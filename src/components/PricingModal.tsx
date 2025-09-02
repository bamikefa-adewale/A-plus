import { useUserStore } from "@/store"
import { CustomModal } from "./custom-modal"

const PricingModal = ({ open, onOpenChange, onPurchase }: PricingModalProps) => {
  const { user } = useUserStore()
  const plans = [
    {
      name: 'Core 1 Only',
      price: '$29.99 / 1 Month',
      features: [
        '5 Hardware Domains',
        '500 Practice Questions',
        '50-Question Assessments',
        'Detailed Explanations'
      ],
      isUnlocked: user?.core1,
      id: 'core1'
    },
    {
      name: 'Core 2 Only',
      id: 'core2',
      price: '$29.99 / 1 Month',
      features: [
        '4 Software Domains',
        '400 Practice Questions',
        '50-Question Assessments',
        'Detailed Explanations'
      ],
      isUnlocked: user?.core2,
    },
    {
      name: 'Full Access',
      id: 'full_core',
      price: '$49.99 / 3 Months',
      featured: true,
      features: [
        'All 9 Domains',
        '900 Practice Questions',
        '50-Question Assessments',
        'Detailed Explanations',
        'BEST VALUE - Save $10'
      ],
      isUnlocked: user?.full_core,
    }
  ]

  return (
    <CustomModal
      title=""
      description=""
      open={open}
      onOpenChange={onOpenChange}
    >
      <div onClick={(e) => e.stopPropagation()} className="h-auto max-h-[70vh] overflow-y-auto">
        <span className="close text-3xl absolute top-4 right-6 cursor-pointer text-primary-500 hover:text-secondary-500" onClick={() => onOpenChange(false)}>
          &times;
        </span>

        <h2 className="text-3xl font-bold text-center mb-8">Choose Your A+ Practice Plan</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`price-card ${plan.featured ? 'featured' : ''} ${plan.isUnlocked ? 'unlocked' : 'locked'}`}
            >
              <h3 className="text-xl font-semibold mb-4">{plan.name}</h3>
              <div className="text-2xl font-bold text-primary-500 mb-4">{plan.price}</div>
              <div className="text-slate-300 mb-6 space-y-2">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="text-sm">
                    {feature}
                  </div>
                ))}
              </div>
              <button
                className={`btn ${plan.isUnlocked ? 'bg-gradient-to-br from-success to-success-900' : 'bg-gradient-to-r from-red-500 to-red-600'}`}
                disabled={plan.isUnlocked}
                onClick={() => onPurchase(plan.id, plan.id === 'full_core' ? "49.99" : "29.99")}
              >

                Get {plan.name} Access
              </button>
            </div>
          ))}
        </div>
      </div>
    </CustomModal>
  )
}

export default PricingModal
interface PricingModalProps {
  onPurchase: (plan: string, price: string) => void
  onOpenChange: (open: boolean) => void
  open: boolean
}