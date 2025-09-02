import type { QuizResults } from "@/store/quizStore"

interface Question {
  question: string
  options: string[]
  correct: number
  explanation: string
}

interface ResultsProps {
  results: QuizResults
  onRetry: () => void
  onGoBack: () => void
}

const Results = ({ results, onRetry, onGoBack }: ResultsProps) => {
  const isPass = results.score >= 70
  const incorrectAnswers = results.totalQuestions - results.correctAnswers

  return (
    <div className="max-w-4xl mx-auto text-center">
      <div className="question-card">
        <h2 className="text-4xl mb-5">
          {results.domain} Results
        </h2>

        <div className={`text-6xl font-bold mb-5 ${isPass ? 'text-green-500' : 'text-red-500'}`}>
          {results.score}%
        </div>

        {/* Domain Progression Indicator */}
        <div className={`mb-6 p-4 rounded-lg ${isPass ? 'bg-green-500/10 border border-green-500/20' : 'bg-red-500/10 border border-red-500/20'}`}>
          <div className={`text-lg font-semibold ${isPass ? 'text-green-400' : 'text-red-400'}`}>
            {isPass ? '🎉 Congratulations!' : '📚 Keep Studying'}
          </div>
          <div className="text-slate-300 text-sm mt-1">
            {isPass
              ? 'You\'ve unlocked the next domain! You can now proceed to practice the next section.'
              : 'You need to score 70% or higher to unlock the next domain. Review the explanations and try again.'
            }
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-8">
          <div className="bg-white/5 p-5 rounded-lg">
            <div className="text-2xl font-bold text-primary-500">{results.correctAnswers}</div>
            <div className="text-slate-400 text-sm">Correct</div>
          </div>
          <div className="bg-white/5 p-5 rounded-lg">
            <div className="text-2xl font-bold text-red-500">{incorrectAnswers}</div>
            <div className="text-slate-400 text-sm">Incorrect</div>
          </div>
          <div className="bg-white/5 p-5 rounded-lg">
            <div className="text-2xl font-bold text-primary-500">{results.timeSpent}m</div>
            <div className="text-slate-400 text-sm">Time Spent</div>
          </div>
          <div className="bg-white/5 p-5 rounded-lg">
            <div className={`text-2xl font-bold ${results.score >= 70 ? 'text-green-500' : 'text-red-500'}`}>
              {isPass ? 'PASS' : 'FAIL'}
            </div>
            <div className="text-slate-400 text-sm">Status</div>
          </div>
        </div>

        <div className="flex justify-center gap-4 flex-wrap mb-8">
          <button className="btn" onClick={onRetry}>
            Retry Quiz
          </button>
          <button className="btn btn-secondary" onClick={onGoBack}>
            Back to Domains
          </button>
        </div>

        {/* Question Review & Explanations Section */}
        <div className="mt-12">
          <h3 className="text-2xl font-bold text-white mb-8">Question Review & Explanations</h3>

          <div className="space-y-6">
            {results.questions?.map((question: Question, index: number) => {
              const userAnswer = results.answers?.[index]
              const isCorrect = userAnswer === question.correct
              const answerLetter = userAnswer >= 0 ? String.fromCharCode(65 + userAnswer) : 'No Answer'
              const correctLetter = String.fromCharCode(65 + question.correct)

              return (
                <div
                  key={index}
                  className={`bg-gradient-to-br from-slate-800 to-slate-900 border-2 rounded-lg p-6 ${isCorrect ? 'border-green-500' : 'border-red-500'
                    }`}
                >
                  <div className={`font-bold mb-4 ${isCorrect ? 'text-green-500' : 'text-red-500'
                    }`}>
                    Question {index + 1}: {isCorrect ? 'CORRECT' : 'INCORRECT'}
                  </div>

                  <div className="text-white mb-4 leading-relaxed">
                    {question.question}
                  </div>

                  <div className="text-slate-400 mb-3">
                    Your Answer: {answerLetter} {userAnswer >= 0 ? question.options[userAnswer] : 'No answer selected'}
                  </div>

                  <div className="text-green-500 mb-4">
                    Correct Answer: {correctLetter} {question.options[question.correct]}
                  </div>

                  <div className="bg-primary-500/10 border-l-4 border-primary-500 p-4 rounded-r-lg">
                    <strong className="text-primary-500">Explanation:</strong>
                    <div className="text-slate-300 mt-2 leading-relaxed">
                      {question.explanation}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Results
