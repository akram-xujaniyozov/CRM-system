import { type ReactNode, Suspense } from 'react'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'

import { MainLayout } from '@/app/layout'
import { LoginPage, ProfilePage } from '@/modules/auth'
import { ClientsPage, ClientPage } from '@/modules/clients'
import { DashboardPage } from '@/modules/dashboard'
import { TasksPage } from '@/modules/tasks'
import { UsersPage, UserPage } from '@/modules/users'
import { ROUTES } from '@/shared/constants'

import { ProtectedRoute, PublicRoute } from './RouteGuards'
import { NuqsProvider } from '../providers'

const withSuspense = (Component: ReactNode) => (
  <Suspense fallback={<div>Loading...</div>}>{Component}</Suspense>
)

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
        <NuqsProvider>
          <MainLayout />
        </NuqsProvider>
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to={ROUTES.DASHBOARD} replace />,
      },
      {
        path: ROUTES.DASHBOARD.slice(1),
        element: withSuspense(<DashboardPage />),
      },
      {
        path: ROUTES.USERS.slice(1),
        element: withSuspense(<UsersPage />),
      },
      {
        path: ROUTES.USER_PROFILE.slice(1),
        element: withSuspense(<UserPage />),
      },
      {
        path: ROUTES.CLIENTS.slice(1),
        element: withSuspense(<ClientsPage />),
      },
      {
        path: ROUTES.CLIENT_PROFILE.slice(1),
        element: withSuspense(<ClientPage />),
      },
      {
        path: ROUTES.TASKS.slice(1),
        element: withSuspense(<TasksPage />),
      },

      {
        path: ROUTES.PROFILE.slice(1),
        element: withSuspense(<ProfilePage />),
      },
      {
        path: '*',
        element: <div>Not Found</div>,
      },
    ],
  },
])

export const AppRouter = () => <RouterProvider router={router} />
