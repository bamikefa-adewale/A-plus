import supabase from "../supabase";
import type { SubscriptionPayload } from "../types/subscription";

// Helper function to add months to a date
const addMonths = (date: Date, months: number): Date => {
  const newDate = new Date(date);
  newDate.setMonth(newDate.getMonth() + months);
  return newDate;
};

export const createSubscription = async (payload: SubscriptionPayload): Promise<boolean> => {
  const { user_id, plan, amount, transaction_id, months = 1 } = payload;

  try {
    // Calculate start and end dates for this subscription
    const startDate = new Date().toISOString();
    const endDate = addMonths(new Date(), months).toISOString();

    // Create new subscription record with separate start and end dates
    const { error: createError } = await supabase
      .from("subscriptions_a_plus")
      .insert({
        user_id,
        plan,
        status: "active",
        start_date: startDate,
        end_date: endDate,
        transaction_id,
        amount,
        created_at: new Date().toISOString()
      });

    if (createError) {
      throw new Error(`Failed to create subscription: ${createError.message}`);
    }

    // Update user profile to reflect subscription status
    const profileUpdate: any = {
      transaction_id,
      [`amount_${plan}`]: amount.toString()
    };

    // Set the appropriate core flags
    if (plan === "core1") {
      profileUpdate.core1 = true;
    } else if (plan === "core2") {
      profileUpdate.core2 = true;
    } else if (plan === "full_core") {
      profileUpdate.full_core = true;
      profileUpdate.core1 = true;
      profileUpdate.core2 = true;
    }

    const { error: profileError } = await supabase
      .from("profile")
      .update(profileUpdate)
      .eq("id", user_id);

    if (profileError) {
      console.error("Error updating profile:", profileError);
      // Don't throw here as subscription was created successfully
    }

    return true;
  } catch (error) {
    console.error("Error creating subscription:", error);
    throw error;
  }
};

// Legacy function for backward compatibility
export const subscriptionApi = async (payload: any) => {
  // Convert legacy payload to new format
  const newPayload: SubscriptionPayload = {
    user_id: payload.id,
    plan: payload.core1 ? "core1" : payload.core2 ? "core2" : "full_core",
    amount: parseFloat(payload[`amount_${payload.core1 ? "core1" : payload.core2 ? "core2" : "full_core"}`] || "0"),
    transaction_id: payload.transaction_id,
    months: payload.months || 1 // Default to 1 month for core1/core2 if not specified
  };

  return createSubscription(newPayload);
};

export const fetchSubscription = async () => {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: sub } = await supabase
    .from("subscriptions_a_plus")
    .select("*")
    .eq("user_id", user.id)
    .eq("status", "active")
    .order("end_date", { ascending: false })
    .limit(1)
    .maybeSingle();

  return sub;
};

export const getUserSubscriptions = async (userId: string) => {
  const { data: subscriptions, error } = await supabase
    .from("subscriptions_a_plus")
    .select("*")
    .eq("user_id", userId)
    .eq("status", "active")
    .order("end_date", { ascending: false });

  if (error) {
    console.error("Error fetching user subscriptions:", error);
    throw new Error("Failed to fetch user subscriptions");
  }

  return subscriptions || [];
};

// Helper function to get remaining time for a subscription
export const getRemainingTime = (endDate: Date): number => {
  const now = new Date();
  const end = new Date(endDate);
  const diffTime = end.getTime() - now.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return Math.max(0, diffDays);
};

// Helper function to merge subscriptions
export const mergeSubscriptions = (subscriptions: any[]): any => {
  if (!subscriptions || subscriptions.length === 0) {
    return null;
  }

  // Find the subscription with the latest end date
  const latestSubscription = subscriptions.reduce((latest, current) => {
    const latestDate = new Date(latest.end_date);
    const currentDate = new Date(current.end_date);
    return currentDate > latestDate ? current : latest;
  });

  return latestSubscription;
};
