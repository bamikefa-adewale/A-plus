import React from 'react';
import useUserSubscriptions from '../../hooks/useUserSubscriptions';
import { format } from 'date-fns';

interface SubscriptionDisplayProps {
  userId: string;
}

const SubscriptionDisplay: React.FC<SubscriptionDisplayProps> = ({ userId }) => {
  const { data: subscriptions, isLoading, error } = useUserSubscriptions(userId);

  if (isLoading) {
    return (
      <div className="bg-[#1a1f2e] p-4 rounded-lg border border-[#2d3748]">
        <div className="animate-pulse">
          <div className="h-4 bg-[#2d3748] rounded w-1/3 mb-2"></div>
          <div className="h-3 bg-[#2d3748] rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-900/20 border border-red-500/50 p-4 rounded-lg">
        <p className="text-red-400 text-sm">Failed to load subscription information</p>
      </div>
    );
  }

  if (!subscriptions || subscriptions.length === 0) {
    return null
  }

  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), 'MMM dd, yyyy');
    } catch {
      return 'Invalid date';
    }
  };

  const getDaysRemaining = (endDate: string) => {
    const end = new Date(endDate);
    const now = new Date();
    const diffTime = end.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getStatusColor = (endDate: string) => {
    const daysRemaining = getDaysRemaining(endDate);
    if (daysRemaining <= 0) return 'text-red-400';
    if (daysRemaining <= 7) return 'text-yellow-400';
    if (daysRemaining <= 30) return 'text-orange-400';
    return 'text-green-400';
  };

  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold text-white">Your Subscriptions</h3>
      {subscriptions.map((subscription) => {
        const daysRemaining = getDaysRemaining(subscription.end_date);
        const statusColor = getStatusColor(subscription.end_date);

        return (
          <div key={subscription.id} className="bg-[#1a1f2e] p-4 rounded-lg border border-[#2d3748]">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h4 className="font-medium text-white capitalize">
                  {subscription.plan.replace('_', ' ')} Plan
                </h4>
                <p className="text-sm text-gray-400">
                  Started: {formatDate(subscription.start_date)}
                </p>
              </div>
              <span className={`text-sm font-medium ${statusColor}`}>
                ${subscription.amount}
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-300">Expires:</span>
                <span className={`text-sm font-medium ${statusColor}`}>
                  {formatDate(subscription.end_date)}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-300">Status:</span>
                <span className={`text-sm font-medium ${statusColor}`}>
                  {daysRemaining > 0 ? `${daysRemaining} days remaining` : 'Expired'}
                </span>
              </div>

              {subscription.plan === 'full_core' && (
                <div className="mt-2 p-2 bg-blue-900/20 border border-blue-500/30 rounded">
                  <p className="text-xs text-blue-400">
                    ⭐ Full Core plan extends all existing subscriptions
                  </p>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SubscriptionDisplay;
