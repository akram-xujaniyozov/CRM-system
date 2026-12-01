import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";

import { API } from "../axios";
import { ROUTES, URLS } from "@/shared/constants";
import { useAuthStore } from "@/shared/store";

type RetryRequestConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
};

let isRefreshing = false;

let failedQueue: {
  resolve: (token: string) => void;
  reject: (err: unknown) => void;
}[] = [];

const processQueue = (error: unknown, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else if (token) {
      prom.resolve(token);
    }
  });

  failedQueue = [];
};

export const errorInterceptor = async (error: AxiosError) => {
  const originalRequest = error.config as RetryRequestConfig | undefined;

  if (error.message === "Network Error" || !originalRequest) {
    return Promise.reject(error);
  }

  const requestUrl = originalRequest.url || "";

  const isAuthRoute =
    requestUrl.includes(URLS.auth.login) ||
    requestUrl.includes(URLS.auth.refreshToken);

  if (error.response?.status !== 401 || originalRequest._retry || isAuthRoute) {
    return Promise.reject(error);
  }

  originalRequest._retry = true;

  if (isRefreshing) {
    return new Promise<string>((resolve, reject) => {
      failedQueue.push({ resolve, reject });
    }).then((token) => {
      originalRequest.headers.Authorization = `Bearer ${token}`;
      return API(originalRequest);
    });
  }

  isRefreshing = true;

  try {
    const refreshResponse = await axios.post<{ accessToken: string }>(
      `${import.meta.env.VITE_BASE_URL}${URLS.auth.refreshToken}`,
      {},
      {
        timeout: 30_000,
        withCredentials: true,
      },
    );

    const { accessToken } = refreshResponse.data;

    if (!accessToken) {
      throw new Error("Refresh failed");
    }

    useAuthStore.getState().setToken(accessToken);

    API.defaults.headers.common.Authorization = `Bearer ${accessToken}`;

    processQueue(null, accessToken);

    originalRequest.headers.Authorization = `Bearer ${accessToken}`;

    return API(originalRequest);
  } catch (refreshError) {
    processQueue(refreshError);

    useAuthStore.getState().clearAuth();

    delete API.defaults.headers.common.Authorization;

    window.location.href = ROUTES.SIGNIN;

    return Promise.reject(refreshError);
  } finally {
    isRefreshing = false;
  }
};
