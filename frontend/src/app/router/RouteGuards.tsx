import { Navigate } from 'react-router-dom'

import { ROUTES } from '@/shared/constants'
import { useAuthStore } from '@/shared/store'

type Props = {
  children: React.ReactNode
}

// Public Route
export const PublicRoute = ({ children }: Props) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)

  if (isAuthenticated) {
    return <Navigate to={ROUTES.HOME} replace />
  }

  return <>{children}</>
}

// Protected Route
export const ProtectedRoute = ({ children }: Props) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.SIGNIN} replace />
  }

  return <>{children}</>
}
