import { useMutation } from "@tanstack/react-query";
import { logout } from "../services/auth";
import { toast } from "react-toastify";
import { useUserStore } from "@/store";


const useLogout = (redirectTo = "/auth/login") => {
  const { clearUser } = useUserStore();
  const { mutate, isPending } = useMutation({
    mutationFn: logout,
    onSuccess: (data) => {
      if (data?.success) {
        toast.success(data.message);
        clearUser();
        // Clear all localStorage data using utility function
        localStorage.clear();
        window.location.href = redirectTo;
      }
    },
    onError: (error) => {
      toast.error(error.message || "Failed to logout");
    },
  });
  return {
    logout: mutate,
    isPending,
  };
};

export default useLogout;
