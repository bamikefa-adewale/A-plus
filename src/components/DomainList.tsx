import { useLocation } from "react-router"
import CustomBack from "./ui/custom-back"

const DomainList = ({ exam, domains, progress, onSelectDomain, onGoBack }) => {
  const examTitle = exam === 'core1' ? 'Core 1 - Hardware' : 'Core 2 - Software'

  // Function to check if a domain is accessible
  const isDomainAccessible = (domainIndex: number) => {
    // First domain is always accessible
    if (domainIndex === 0) return true

    // Check if previous domain has at least 70% score
    const previousDomainProgress = progress[domainIndex - 1]
    return previousDomainProgress.bestScore >= 70
  }

  // Function to handle domain selection
  const handleDomainSelect = (domainName: string, domainIndex: number) => {
    if (isDomainAccessible(domainIndex)) {
      onSelectDomain(domainName)
    }
  }
  const { pathname } = useLocation()
  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl text-center mb-2">{examTitle}</h2>
        <p className="text-slate-300 text-center">Select a domain to practice</p>
        <p className="text-slate-400 text-center text-sm mt-2">
          Score 70% or higher to unlock the next domain
        </p>

        {/* Progress Overview
        <div className="mt-6 mb-8 p-4 bg-slate-800/50 rounded-lg">
          <div className="text-center text-slate-300 mb-3">
            <span className="font-semibold">Domain Progress:</span>
          </div>
          <div className="flex justify-center gap-2 flex-wrap">
            {domains.map((domain, index) => {
              const domainProgress = progress[index]
              const isCompleted = domainProgress.bestScore >= 70
              const isAccessible = isDomainAccessible(index)

              return (
                <div
                  key={domain.name}
                  className={`px-3 py-1 rounded-full text-xs font-medium ${isCompleted
                    ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                    : isAccessible
                      ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                      : 'bg-slate-600/50 text-slate-400 border border-slate-500/30'
                    }`}
                >
                  {index + 1}
                </div>
              )
            })}
          </div>
          <div className="text-center text-xs text-slate-400 mt-2">
            <span className="inline-block w-3 h-3 bg-green-500/20 border border-green-500/30 rounded mr-1"></span>
            Completed •
            <span className="inline-block w-3 h-3 bg-yellow-500/20 border border-yellow-500/30 rounded mx-1"></span>
            Available •
            <span className="inline-block w-3 h-3 bg-slate-600/50 border border-slate-500/30 rounded ml-1"></span>
            Locked
          </div>
        </div> */}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {domains.map((domain, index) => {
          const domainProgress = progress[index]
          const progressPercentage = domainProgress.attempts > 0
            ? Math.round((domainProgress.bestScore / 100) * 100)
            : 0
          const isAccessible = isDomainAccessible(index)
          const isLocked = !isAccessible

          return (
            <div
              key={domain.name}
              className={`domain-card relative ${isLocked ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer hover:scale-105'}`}
              onClick={() => handleDomainSelect(domain.name, index)}
            >
              {/* Lock overlay for inaccessible domains */}
              {isLocked && (
                <div className="absolute inset-0 bg-slate-900/80 rounded-xl flex items-center justify-center z-10">
                  <div className="text-center">
                    <div className="text-4xl mb-2">🔒</div>
                    <div className="text-white font-semibold">Locked</div>
                    <div className="text-slate-300 text-sm">
                      Score 70%+ on previous domain
                    </div>
                  </div>
                </div>
              )}

              <h3 className="text-xl font-semibold text-white mb-4">{domain.name}</h3>
              <p className="text-slate-300 mb-4 leading-relaxed">{domain.description}</p>

              <div className="bg-slate-800 rounded-lg h-2 w-full mb-4 overflow-hidden">
                <div
                  className={`h-full rounded-lg transition-all duration-300 ${progressPercentage >= 70
                    ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                    : progressPercentage > 0
                      ? 'bg-gradient-to-r from-yellow-500 to-orange-500'
                      : 'bg-gradient-to-r from-primary-500 to-secondary-500'
                    }`}
                  style={{ width: `${progressPercentage}%` }}
                ></div>
              </div>

              <div className="flex justify-between text-sm text-slate-400">
                <span>Attempts: {domainProgress.attempts}</span>
                <span>Best: {domainProgress.bestScore}%</span>
              </div>

              {/* Progress indicator */}
              {domainProgress.attempts > 0 && (
                <div className="mt-2 text-xs text-center">
                  {progressPercentage >= 70 ? (
                    <span className="text-green-400">✓ Domain Complete</span>
                  ) : (
                    <span className="text-yellow-400">
                      Need {70 - progressPercentage}% more to unlock next domain
                    </span>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default DomainList
