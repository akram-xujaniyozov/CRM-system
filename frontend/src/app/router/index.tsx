import { type ReactNode, Suspense } from "react";
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";

import { ProtectedRoute } from "./ProtectedRoute";
import { PublicRoute } from "./PublicRoute";

import { MainLayout } from "@/app/layouts";
import { LoginPage } from "@/modules/auth/pages";
import { ProfilePage } from "@/modules/profile/pages";

import { ROUTES } from "@/shared/constants";

const withSuspense = (Component: ReactNode) => (
  <Suspense fallback={<div>Loading...</div>}>{Component}</Suspense>
);

const router = createBrowserRouter([
  {
    path: ROUTES.SIGNIN,
    element: (
      <PublicRoute>
        <LoginPage />
      </PublicRoute>
    ),
  },
  {
    path: ROUTES.HOME,
    element: (
      <ProtectedRoute>
        <MainLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to={ROUTES.DASHBOARD} replace />,
      },
      {
        path: ROUTES.DASHBOARD.slice(1),
        element: <div>Dashboard</div>,
      },
      {
        path: ROUTES.USERS.slice(1),
        element: <div>Users</div>,
      },
      {
        path: ROUTES.CLIENTS.slice(1),
        element: <div>Clients</div>,
      },
      {
        path: ROUTES.TASKS.slice(1),
        element: <div>Tasks</div>,
      },
      {
        path: ROUTES.COMMENTS.slice(1),
        element: <div>Comments</div>,
      },
      {
        path: ROUTES.PROFILE.slice(1),
        element: withSuspense(<ProfilePage />),
      },
      {
        path: "*",
        element: <div>Not Found</div>,
      },
    ],
  },
]);

export const AppRouter = () => <RouterProvider router={router} />;
