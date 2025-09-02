import { Navigate, useNavigate, useParams } from 'react-router'
import { useQuizStore } from '../store/quizStore'
import Results from '../components/Results'
import Headers from '@/components/Header'
import useCurrentUser from '@/hooks/useCurrentUser'
// import { useState } from 'react'

const ResultsPage = () => {
  const { currentUser } = useCurrentUser()
  const navigate = useNavigate()
  const { examSelector } = useParams()
  const { resultsHistory } = useQuizStore()
  // const [showModal, setShowModal] = useState(false)
  // const [userAccess, setUserAccess] = useState({ core1: true, core2: true })
  // Get the most recent result (first in the array)
  const latestResult = resultsHistory[0]

  const handleRetry = () => {
    navigate(`/home/${examSelector}`)
  }

  const handleGoBack = () => {
    navigate('/home')
  }

  // const handleClearHistory = () => {
  //   clearHistory()
  // }


  // If no results found, redirect to home
  if (!latestResult) {
    navigate('/home')
    return null
  }

  if (!currentUser.user.core1 || !currentUser.user.core2 || !currentUser.user.full_core) {
    return <Navigate to="/home" replace />;
  }
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="container mx-auto px-4 py-4">
        <Headers

        />
        <Results
          results={latestResult}
          onRetry={handleRetry}
          onGoBack={handleGoBack}
        />

        {/* Results History Section
        {resultsHistory.length > 1 && (
          <div className="mt-12">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white">Previous Attempts</h2>
              <button
                onClick={handleClearHistory}
                className="btn btn-secondary text-sm"
              >
                Clear History
              </button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {resultsHistory.slice(1).map((result, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-lg p-6"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className={`text-2xl font-bold ${result.score >= 70 ? 'text-green-500' : 'text-red-500'}`}>
                      {result.score}%
                    </div>
                    <div className={`text-sm px-2 py-1 rounded ${result.score >= 70 ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                      {result.score >= 70 ? 'PASS' : 'FAIL'}
                    </div>
                  </div>

                  <div className="text-slate-400 text-sm mb-3">
                    {result.correctAnswers}/{result.totalQuestions} correct
                  </div>

                  <div className="text-slate-400 text-sm mb-3">
                    Time: {result.timeSpent}m
                  </div>

                  <div className="text-slate-500 text-xs">
                    {new Date(result.completedAt).toLocaleDateString()} at {new Date(result.completedAt).toLocaleTimeString()}
                  </div>

                  {result.examType && (
                    <div className="text-slate-500 text-xs mt-1">
                      {result.examType}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )} */}
      </div>
    </div>
  )
}

export default ResultsPage
