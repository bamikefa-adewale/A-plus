import { useState, useEffect } from 'react'

const Quiz = ({ quizData, onFinish, onGoBack }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [answers, setAnswers] = useState([])
  const [showExplanation, setShowExplanation] = useState(false)
  const [timeLeft, setTimeLeft] = useState(quizData.timeLimit)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const currentQuestion = quizData.questions[currentQuestionIndex]
  const totalQuestions = quizData.questions.length

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer)
          handleFinish()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const handleAnswerSelect = (answerIndex) => {
    if (isSubmitted) return
    setSelectedAnswer(answerIndex)
  }

  const handleSubmit = () => {
    if (selectedAnswer === null) return

    const newAnswers = [...answers]
    newAnswers[currentQuestionIndex] = selectedAnswer
    setAnswers(newAnswers)
    setIsSubmitted(true)
    setShowExplanation(true)
  }

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(prev => prev + 1)
      setSelectedAnswer(answers[currentQuestionIndex + 1] || null)
      setIsSubmitted(false)
      setShowExplanation(false)
    } else {
      handleFinish()
    }
  }

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1)
      setSelectedAnswer(answers[currentQuestionIndex - 1] || null)
      setIsSubmitted(false)
      setShowExplanation(false)
    }
  }

  const handleFinish = () => {
    const correctAnswers = answers.reduce((count, answer, index) => {
      return count + (answer === quizData.questions[index].correct ? 1 : 0)
    }, 0)

    const score = Math.round((correctAnswers / totalQuestions) * 100)
    const timeSpent = Math.floor((Date.now() - quizData.startTime) / 1000 / 60)

    onFinish({
      exam: quizData.exam,
      domain: quizData.domain,
      score,
      correctAnswers,
      totalQuestions,
      timeSpent,
      answers,
      questions: quizData.questions
    })
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const isAnswered = answers[currentQuestionIndex] !== undefined

  return (
    <div className="max-w-4xl mx-auto">


      <div className="question-card mb-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl mb-4">{quizData.domain}</h2>
          <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3 mb-4">
            <div className="text-yellow-400 text-sm font-semibold">
              🎯 Score 70% or higher to unlock the next domain
            </div>
          </div>
          <div className="flex justify-center gap-8 flex-wrap">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary-500">
                {currentQuestionIndex + 1}/{totalQuestions}
              </div>
              <div className="text-slate-400 text-sm">Question</div>
            </div>
            <div className="text-center">
              <div className={`text-2xl font-bold ${timeLeft <= 30 ? 'text-red-500' : 'text-primary-500'}`}>
                {formatTime(timeLeft)}
              </div>
              <div className="text-slate-400 text-sm">Time Left</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary-500">
                {Math.round((answers.filter(a => a !== undefined).length / totalQuestions) * 100)}%
              </div>
              <div className="text-slate-400 text-sm">Progress</div>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <div className="text-primary-500 font-bold mb-4">
            Question {currentQuestionIndex + 1}
          </div>
          <div className="text-lg leading-relaxed mb-6">
            {currentQuestion.question}
          </div>
        </div>

        <div className="space-y-3 mb-6">
          {currentQuestion.options.map((option, index) => {
            let className = "answer-option"
            if (isAnswered) {
              if (index === currentQuestion.correct) {
                className += " correct"
              } else if (index === answers[currentQuestionIndex] && index !== currentQuestion.correct) {
                className += " incorrect"
              }
            } else if (index === selectedAnswer) {
              className += " selected"
            }

            return (
              <div
                key={index}
                className={className}
                onClick={() => handleAnswerSelect(index)}
              >
                <div className="answer-letter">
                  {String.fromCharCode(65 + index)}
                </div>
                <div className="flex-1">{option}</div>
              </div>
            )
          })}
        </div>

        {showExplanation && (
          <div className="bg-primary-500/10 border-l-4 border-primary-500 p-5 rounded-r-lg">
            <h4 className="text-primary-500 font-bold mb-2">Explanation:</h4>
            <p className="text-slate-300">{currentQuestion.explanation}</p>
          </div>
        )}
      </div>

      <div className="flex justify-between items-center flex-wrap gap-4">
        <button
          className="btn btn-secondary"
          onClick={handlePrevious}
          disabled={currentQuestionIndex === 0}
        >
          Previous
        </button>

        <div className="flex gap-3">
          {!isSubmitted ? (
            <button
              className="btn"
              onClick={handleSubmit}
              disabled={selectedAnswer === null}
            >
              Submit Answer
            </button>
          ) : (
            <>
              <button
                className="btn"
                onClick={handleNext}
                style={{ display: currentQuestionIndex < totalQuestions - 1 ? 'block' : 'none' }}
              >
                Next Question
              </button>
              <button
                className="btn"
                onClick={handleFinish}
                style={{ display: currentQuestionIndex === totalQuestions - 1 ? 'block' : 'none' }}
              >
                Finish Quiz
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default Quiz
