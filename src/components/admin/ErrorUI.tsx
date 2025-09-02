import React from 'react'

interface ErrorUIProps {
  message?: string
  handleRetry?: () => void
}

const ErrorUI: React.FC<ErrorUIProps> = ({ message = 'Something went wrong', handleRetry }) => {
  return (
    <div className="text-center py-12">
      <div className="text-red-500 text-6xl mb-4">⚠️</div>
      <h3 className="text-lg font-medium text-gray-900 mb-2">Error</h3>
      <p className="text-gray-500">{message}</p>
      {handleRetry && (
        <button
          onClick={handleRetry}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Retry
        </button>
      )}
    </div>
  )
}

export default ErrorUI
