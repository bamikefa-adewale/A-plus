import { useState, useEffect } from 'react'
import { useParams, useNavigate, Navigate } from "react-router"
import Headers from '@/components/Header'
import DomainList from '@/components/DomainList'
import Quiz from '@/components/Quiz'
import PricingModal from '@/components/PricingModal'
import { questionDatabase, domainInfo } from '@/data/questionDatabase'
import { useQuizStore, type Question } from '@/store/quizStore'
import useCurrentUser from '@/hooks/useCurrentUser'

interface QuizData {
  exam: string
  domain: string
  questions: Question[]
  currentQuestion: number
  answers: number[]
  startTime: number
  timeLimit: number
}

interface QuizResults {
  exam: string
  domain: string
  score: number
  totalQuestions: number
  correctAnswers: number
  timeSpent: number
  answers: number[]
}

const ExamSelectorPage = () => {
  const { currentUser } = useCurrentUser()
  const params = useParams()
  const navigate = useNavigate()
  const exam = params.examSelector
  const { saveResults } = useQuizStore()

  const [userAccess, setUserAccess] = useState({ core1: true, core2: false })
  const [showModal, setShowModal] = useState(false)
  const [quizData, setQuizData] = useState<QuizData | null>(null)
  const [progress, setProgress] = useState(() => {
    const saved = localStorage.getItem('aplus-progress')
    return saved ? JSON.parse(saved) : {
      core1: Array(5).fill(null).map(() => ({ attempts: 0, bestScore: 0 })),
      core2: Array(4).fill(null).map(() => ({ attempts: 0, bestScore: 0 }))
    }
  })

  useEffect(() => {
    localStorage.setItem('aplus-progress', JSON.stringify(progress))
  }, [progress])

  const startQuiz = (exam: string, domain: string) => {
    const examData = questionDatabase[exam as keyof typeof questionDatabase]
    const questions = examData[domain as keyof typeof examData]
    const shuffledQuestions = [...questions].sort(() => Math.random() - 0.5).slice(0, 50)

    setQuizData({
      exam,
      domain,
      questions: shuffledQuestions,
      currentQuestion: 0,
      answers: [],
      startTime: Date.now(),
      timeLimit: 120 // 2 minutes
    })
  }

  const finishQuiz = (quizResults: QuizResults) => {
    // Save results to Zustand store
    saveResults({
      score: quizResults.score,
      correctAnswers: quizResults.correctAnswers,
      totalQuestions: quizResults.totalQuestions,
      timeSpent: quizResults.timeSpent,
      questions: quizData?.questions || [],
      answers: quizResults.answers || [],
      examType: `${quizResults.exam} - ${quizResults.domain}`,
      exam: quizResults.exam,
      domain: quizResults.domain
    })

    // Update progress
    const domainIndex = domainInfo[quizResults.exam as keyof typeof domainInfo].findIndex((d: any) => d.name === quizResults.domain)
    const currentProgress = progress[quizResults.exam as keyof typeof progress][domainIndex]
    const newProgress = {
      attempts: currentProgress.attempts + 1,
      bestScore: Math.max(currentProgress.bestScore, quizResults.score)
    }

    setProgress((prev: any) => ({
      ...prev,
      [quizResults.exam]: prev[quizResults.exam].map((p: any, i: number) =>
        i === domainIndex ? newProgress : p
      )
    }))

    // Navigate to results page
    navigate(`/home/${exam}/results`)
  }

  const goBack = () => {
    if (quizData) {
      setQuizData(null)
    } else {
      navigate('/home')
    }
  }

  const resetAccess = () => {
    setUserAccess({ core1: false, core2: false })
    setProgress({
      core1: Array(5).fill(null).map(() => ({ attempts: 0, bestScore: 0 })),
      core2: Array(4).fill(null).map(() => ({ attempts: 0, bestScore: 0 }))
    })
    localStorage.removeItem('aplus-progress')
    navigate('/home')
  }

  const purchase = (plan: string) => {
    if (plan === 'core2' || plan === 'full') {
      setUserAccess(prev => ({ ...prev, core2: true }))
    }
    if (plan === 'core1' || plan === 'full') {
      setUserAccess(prev => ({ ...prev, core1: true }))
    }
    setShowModal(false)
    alert(`Demo: ${plan} access granted!\n\nIn production, this would process payment via Stripe/PayPal and unlock the full question database.`)
  }

  // If no exam is selected or exam is invalid, redirect to home
  if (!exam || !domainInfo[exam as keyof typeof domainInfo]) {
    navigate('/home')
    return null
  }


  if (!currentUser.user.core1 || !currentUser.user.core2 || !currentUser.user.full_core) {
    return <Navigate to="/home" replace />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <Headers
        onOpenModal={() => setShowModal(true)}
        onResetAccess={resetAccess}
      />

      <div className="container mx-auto px-5 py-8 max-w-6xl">
        {!quizData && (
          <DomainList
            exam={exam}
            domains={domainInfo[exam as keyof typeof domainInfo]}
            progress={progress[exam as keyof typeof progress]}
            onSelectDomain={(domain: string) => startQuiz(exam, domain)}
            onGoBack={() => navigate('/home')}
          />
        )}

        {quizData && (
          <Quiz
            quizData={quizData}
            onFinish={finishQuiz}
            onGoBack={goBack}
          />
        )}
      </div>

      <PricingModal
        open={showModal}
        onOpenChange={setShowModal}
        onPurchase={purchase}
      />
    </div>
  )
}

export default ExamSelectorPage