# Subscription-Based Payment System

## Overview

This system implements a subscription-based payment model that handles subscription merging and expiration date management for different subscription plans.

## Features

### Subscription Plans
- **Core 1**: Basic subscription for core 1 content
- **Core 2**: Basic subscription for core 2 content  
- **Full Core**: Premium subscription that includes both cores

### Subscription Management

#### 1. Subscription Merging
When a user with an active Core 1 subscription subscribes to Core 2:
- The remaining time from Core 1 is calculated
- A new Core 2 subscription is created
- The total subscription time = remaining Core 1 time + 3 months (new Core 2)
- Both subscriptions are merged into a single extended period

#### 2. Full Core Extension
When a user subscribes to Full Core:
- All existing active subscriptions are extended by 3 months
- A new Full Core subscription is created
- The user gains access to both Core 1 and Core 2 content

#### 3. Expiration Date Management
- All subscriptions have start and end dates
- Expiration dates are automatically calculated based on subscription logic
- Users can see remaining days for each subscription

## Database Schema

### Subscriptions Table
```sql
CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profile(id),
  plan VARCHAR NOT NULL CHECK (plan IN ('core1', 'core2', 'full_core')),
  status VARCHAR NOT NULL DEFAULT 'active',
  start_date TIMESTAMP WITH TIME ZONE NOT NULL,
  end_date TIMESTAMP WITH TIME ZONE NOT NULL,
  transaction_id VARCHAR NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Profile Table Updates
The profile table maintains subscription flags and amounts for backward compatibility:
- `core1`: Boolean flag for Core 1 access
- `core2`: Boolean flag for Core 2 access
- `full_core`: Boolean flag for Full Core access
- `amount_core1`, `amount_core2`, `amount_full_core`: Payment amounts
- `transaction_id`: Latest transaction ID

## API Endpoints

### Create Subscription
```typescript
POST /api/subscriptions
{
  "user_id": "uuid",
  "plan": "core1" | "core2" | "full_core",
  "amount": 49.99,
  "transaction_id": "paypal_transaction_id",
  "months": 3
}
```

### Get User Subscriptions
```typescript
GET /api/subscriptions/user/:userId
```

## Implementation Details

### Subscription Service (`src/services/subscription.tsx`)
- `createSubscription()`: Main function for creating subscriptions
- `mergeSubscriptions()`: Handles merging existing subscription time
- `extendExistingSubscriptions()`: Extends existing subscriptions for Full Core plans
- `getUserSubscriptions()`: Fetches user's active subscriptions

### Helper Functions
- `addMonths()`: Adds months to a date
- `getRemainingTime()`: Calculates remaining subscription time in months
- `mergeSubscriptions()`: Merges existing subscriptions with new ones

### React Hooks
- `useAddSubscription`: Manages subscription creation
- `useUserSubscriptions`: Fetches and manages user subscriptions

### Components
- `SubscriptionDisplay`: Displays user subscription information
- `CheckoutPage`: Updated to use new subscription system

## Usage Examples

### Creating a Core 1 Subscription
```typescript
const subscriptionPayload = {
  user_id: "user-uuid",
  plan: "core1",
  amount: 49.99,
  transaction_id: "paypal-123",
  months: 3
};

await createSubscription(subscriptionPayload);
```

### Checking User Subscriptions
```typescript
const { data: subscriptions } = useUserSubscriptions(userId);

subscriptions?.forEach(sub => {
  console.log(`${sub.plan}: expires ${sub.end_date}`);
});
```

## Migration Notes

### From Legacy System
The system maintains backward compatibility through:
- Legacy `subscriptionApi()` function that converts old payloads
- Profile table updates for existing functionality
- Automatic subscription flag management

### Database Changes Required
1. Create `subscriptions` table if it doesn't exist
2. Ensure `profile` table has subscription-related fields
3. Run any necessary data migrations

## Error Handling

- Network errors during subscription creation
- Invalid subscription data validation
- Database constraint violations
- PayPal payment failures

## Testing

### Test Scenarios
1. New user subscribing to Core 1
2. Core 1 user upgrading to Core 2 (merging)
3. Any user subscribing to Full Core (extending)
4. Subscription expiration handling
5. Multiple subscription management

### Mock Data
```typescript
const mockSubscription = {
  id: "sub-uuid",
  user_id: "user-uuid",
  plan: "core1",
  status: "active",
  start_date: new Date().toISOString(),
  end_date: addMonths(new Date(), 3).toISOString(),
  transaction_id: "mock-transaction",
  amount: 49.99
};
```

## Future Enhancements

- Subscription renewal reminders
- Automatic payment processing
- Subscription tier upgrades/downgrades
- Prorated billing for mid-cycle changes
- Subscription analytics and reporting
- Multi-currency support
- Subscription sharing between users
