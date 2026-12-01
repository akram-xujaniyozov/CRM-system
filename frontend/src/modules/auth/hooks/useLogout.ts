import { useNavigate } from "react-router-dom";

import type { LogoutResponse } from "../types/dto";
import { URLS, ROUTES } from "@/shared/constants";
import { useCreate, type ErrorResponseDto } from "@/shared/lib/api";
import { useAuthStore } from "@/shared/store";

export const useLogout = () => {
  const navigate = useNavigate();
  const clearAuth = useAuthStore((state) => state.clearAuth);

  const {
    mutate: logoutMutate,
    isPending,
    error,
  } = useCreate<undefined, LogoutResponse, ErrorResponseDto>(URLS.auth.logout);

  const logout = () => {
    return logoutMutate(undefined, {
      onSuccess: () => {
        clearAuth();
        navigate(ROUTES.SIGNIN, { replace: true });
      },
      onError: (error) => {
        console.log(error.response?.data.message);
      },
    });
  };

  return {
    logout,
    isPending,
    error,
  };
};
