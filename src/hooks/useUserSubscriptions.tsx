import { useQuery } from "@tanstack/react-query";
import { getUserSubscriptions } from "../services/subscription";

export const useUserSubscriptions = (userId: string) => {
  return useQuery({
    queryKey: ['userSubscriptions', userId],
    queryFn: () => getUserSubscriptions(userId),
    enabled: !!userId,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export default useUserSubscriptions;
