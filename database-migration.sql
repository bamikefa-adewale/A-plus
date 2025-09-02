-- Database Migration for Subscription System
-- Run this script in your Supabase SQL editor or database

-- Create subscriptions_a_plus table if it doesn't exist
CREATE TABLE IF NOT EXISTS subscriptions_a_plus (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profile(id) ON DELETE CASCADE,
  plan VARCHAR NOT NULL CHECK (plan IN ('core1', 'core2', 'full_core')),
  status VARCHAR NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'expired')),
  start_date TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  end_date TIMESTAMP WITH TIME ZONE NOT NULL,
  transaction_id VARCHAR NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_subscriptions_a_plus_user_id ON subscriptions_a_plus(user_id);
CREATE INDEX IF NOT EXISTS idx_subscriptions_a_plus_status ON subscriptions_a_plus(status);
CREATE INDEX IF NOT EXISTS idx_subscriptions_a_plus_end_date ON subscriptions_a_plus(end_date);
CREATE INDEX IF NOT EXISTS idx_subscriptions_a_plus_plan ON subscriptions_a_plus(plan);

-- Create a function to automatically update subscription status based on end_date
CREATE OR REPLACE FUNCTION update_subscription_status()
RETURNS TRIGGER AS $$
BEGIN
  -- Update status to 'expired' if end_date has passed
  IF NEW.end_date < NOW() THEN
    NEW.status = 'expired';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to automatically update subscription status
DROP TRIGGER IF EXISTS trigger_update_subscription_status ON subscriptions_a_plus;
CREATE TRIGGER trigger_update_subscription_status
  BEFORE INSERT OR UPDATE ON subscriptions_a_plus
  FOR EACH ROW
  EXECUTE FUNCTION update_subscription_status();

-- Create a view for active subscriptions with user information
CREATE OR REPLACE VIEW active_subscriptions_a_plus AS
SELECT 
  s.id,
  s.user_id,
  s.plan,
  s.status,
  s.start_date,
  s.end_date,
  s.transaction_id,
  s.amount,
  s.created_at,
  p.name as user_name,
  p.email as user_email
FROM subscriptions_a_plus s
JOIN profile p ON s.user_id = p.id
WHERE s.status = 'active'
ORDER BY s.end_date ASC;

-- Grant necessary permissions (adjust based on your Supabase setup)
-- GRANT SELECT, INSERT, UPDATE, DELETE ON subscriptions_a_plus TO authenticated;
-- GRANT SELECT ON active_subscriptions_a_plus TO authenticated;

-- Optional: Create a function to get subscription summary for a user
CREATE OR REPLACE FUNCTION get_user_subscription_summary(user_uuid UUID)
RETURNS TABLE(
  plan VARCHAR,
  status VARCHAR,
  days_remaining INTEGER,
  amount DECIMAL(10,2)
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    s.plan,
    s.status,
    GREATEST(0, EXTRACT(DAY FROM (s.end_date - NOW())))::INTEGER as days_remaining,
    s.amount
  FROM subscriptions_a_plus s
  WHERE s.user_id = user_uuid
  ORDER BY s.end_date DESC;
END;
$$ LANGUAGE plpgsql;

-- Example usage of the function:
-- SELECT * FROM get_user_subscription_summary('your-user-uuid-here');

-- Optional: Create a function to extend all user subscriptions
CREATE OR REPLACE FUNCTION extend_user_subscriptions(user_uuid UUID, months_to_add INTEGER)
RETURNS VOID AS $$
BEGIN
  UPDATE subscriptions_a_plus 
  SET end_date = end_date + INTERVAL '1 month' * months_to_add
  WHERE user_id = user_uuid AND status = 'active';
END;
$$ LANGUAGE plpgsql;

-- Example usage:
-- SELECT extend_user_subscriptions('your-user-uuid-here', 3);

-- Optional: Create a function to merge subscription time
CREATE OR REPLACE FUNCTION merge_subscription_time(user_uuid UUID, new_plan VARCHAR, months_to_add INTEGER)
RETURNS TIMESTAMP WITH TIME ZONE AS $$
DECLARE
  total_remaining_months INTEGER;
  new_end_date TIMESTAMP WITH TIME ZONE;
BEGIN
  -- Calculate total remaining months from active subscriptions
  SELECT COALESCE(SUM(
    GREATEST(0, EXTRACT(MONTH FROM (end_date - NOW())))
  ), 0) INTO total_remaining_months
  FROM subscriptions_a_plus
  WHERE user_id = user_uuid AND status = 'active';
  
  -- Add new months
  total_remaining_months := total_remaining_months + months_to_add;
  
  -- Calculate new end date
  new_end_date := NOW() + INTERVAL '1 month' * total_remaining_months;
  
  RETURN new_end_date;
END;
$$ LANGUAGE plpgsql;

-- Example usage:
-- SELECT merge_subscription_time('your-user-uuid-here', 'core2', 3);

-- Insert sample data for testing (optional)
-- INSERT INTO subscriptions_a_plus (user_id, plan, status, start_date, end_date, transaction_id, amount)
-- VALUES 
--   ('sample-user-uuid', 'core1', 'active', NOW(), NOW() + INTERVAL '3 months', 'test-transaction-1', 49.99),
--   ('sample-user-uuid', 'core2', 'active', NOW(), NOW() + INTERVAL '2 months', 'test-transaction-2', 49.99);

-- Verify the table structure
-- \d subscriptions_a_plus

-- Check if the view was created
-- \d active_subscriptions_a_plus

-- List all functions
-- \df
