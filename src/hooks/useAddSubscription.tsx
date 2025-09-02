import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createSubscription } from "../services/subscription";
import { toast } from "react-toastify";

const useAddSubscription = () => {
  const queryClient = useQueryClient()
  const { mutate, isPending } = useMutation({
    mutationFn: createSubscription,
    onSuccess: (data) => {
      if (data) {
        queryClient.invalidateQueries({ queryKey: ['currentUser'] })
        queryClient.invalidateQueries({ queryKey: ['userSubscriptions'] })

      }
    },
    onError: (error) => {
      console.error("Subscription error:", error);
      toast.error("Failed to create subscription. Please try again.");
    }
  });
  return {
    mutate,
    isPending,
  };
};

export default useAddSubscription;
