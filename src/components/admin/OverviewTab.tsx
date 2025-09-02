import React from 'react'

interface OverviewTabProps {
  users: any[]
  subscriptions: any[]
  activeSubscriptions: any[]
  totalRevenue: number
  conversionRate: number
  getSubscriptionStatusColor: (status: string) => string
  formatDate: (date: string | Date) => string
  formatCurrency: (amount: number) => string
}

const OverviewTab: React.FC<OverviewTabProps> = ({
  users,
  activeSubscriptions,
  totalRevenue,
  conversionRate,
  formatCurrency
}) => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="font-semibold text-gray-700">Total Users</h3>
          <p className="text-2xl font-bold text-blue-600">{users.length}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="font-semibold text-gray-700">Active Subscriptions</h3>
          <p className="text-2xl font-bold text-green-600">{activeSubscriptions.length}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="font-semibold text-gray-700">Revenue</h3>
          <p className="text-2xl font-bold text-purple-600">{formatCurrency(totalRevenue)}</p>
        </div>
      </div>
      <div className="bg-white p-4 rounded-lg shadow">
        <h3 className="font-semibold text-gray-700 mb-4">Conversion Rate</h3>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div
            className="bg-blue-600 h-2.5 rounded-full"
            style={{ width: `${conversionRate}%` }}
          ></div>
        </div>
        <p className="text-sm text-gray-600 mt-2">{conversionRate}% of users have active subscriptions</p>
      </div>
    </div>
  )
}

export default OverviewTab
