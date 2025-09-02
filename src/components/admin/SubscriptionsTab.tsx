import React from 'react'

interface SubscriptionsTabProps {
  subscriptions: any[]
  getSubscriptionStatusColor: (status: string) => string
  formatDate: (date: string | Date) => string
  formatCurrency: (amount: number) => string
  setSelectedUser: (user: any) => void
  setShowUserModal: (show: boolean) => void
}

const SubscriptionsTab: React.FC<SubscriptionsTabProps> = ({
  subscriptions,
  getSubscriptionStatusColor,
  formatDate,
  formatCurrency,
  setSelectedUser,
  setShowUserModal
}) => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Subscriptions</h2>
      <div className="bg-white rounded-lg shadow">
        <div className="p-4">
          {subscriptions.length > 0 ? (
            <div className="space-y-4">
              {subscriptions.map((subscription) => (
                <div key={subscription.id} className="border-b pb-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-semibold">{subscription.plan}</h3>
                      <p className="text-gray-600">
                        {subscription.users?.name} - {subscription.users?.email}
                      </p>
                      <p className="text-sm text-gray-500">
                        {formatDate(subscription.start_date)} - {formatDate(subscription.end_date)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{formatCurrency(subscription.amount)}</p>
                      <span className={`px-2 py-1 rounded text-xs ${getSubscriptionStatusColor(subscription.status)}`}>
                        {subscription.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No subscriptions found</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default SubscriptionsTab
