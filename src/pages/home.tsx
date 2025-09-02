import { useState, lazy, Suspense } from 'react'
import Headers from '@/components/Header'
import ExamSelector from '@/components/ExamSelector'
import useCurrentUser from '@/hooks/useCurrentUser'
import { useNavigate } from 'react-router'

// Lazy load larger components
const PricingModal = lazy(() => import('@/components/PricingModal'))
const SubscriptionDisplay = lazy(() => import('@/components/ui/SubscriptionDisplay'))

// Loading component for lazy-loaded components
const ComponentLoader = () => (
  <div className="animate-pulse">
    <div className="h-32 bg-gray-700 rounded-lg mb-4"></div>
  </div>
)

function Home() {
  const [showModal, setShowModal] = useState(false)
  const { currentUser } = useCurrentUser()
  const navigate = useNavigate()

  const resetAccess = () => {
    localStorage.removeItem('aplus-progress')
  }

  const purchase = (plan: string, price: string) => {
    setShowModal(false)
    navigate(`/home/checkout?plan=${plan}&price=${price}`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <Headers
        onOpenModal={() => setShowModal(true)}
        onResetAccess={resetAccess}
      />

      <div className="container mx-auto px-5 py-8 max-w-6xl">
        {/* Subscription Status Section */}
        {currentUser?.user?.id && (
          <div className="mb-8">
            <Suspense fallback={<ComponentLoader />}>
              <SubscriptionDisplay userId={currentUser.user.id} />
            </Suspense>
          </div>
        )}

        <ExamSelector />
      </div>

      <Suspense fallback={<ComponentLoader />}>
        <PricingModal
          open={showModal}
          onOpenChange={setShowModal}
          onPurchase={(plan: string, price: string) => purchase(plan, price)}
        />
      </Suspense>
    </div>
  )
}

export default Home
