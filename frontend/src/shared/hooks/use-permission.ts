import type { Permission } from '@/shared/config/permissions'
import { useAuthStore } from '@/shared/store'

const EMPTY_PERMISSIONS: Permission[] = []

export const usePermission = () => {
  const user = useAuthStore((state) => state.user)

  const permissions = user?.permissions ?? EMPTY_PERMISSIONS

  const hasPermission = (permission: Permission) =>
    permissions.includes(permission)

  const hasAnyPermission = (required: Permission[]) =>
    required.some((permission) => permissions.includes(permission))

  const hasAllPermissions = (required: Permission[]) =>
    required.every((permission) => permissions.includes(permission))

  const can = (permission: Permission | Permission[]) => {
    if (Array.isArray(permission)) {
      return hasAnyPermission(permission)
    }

    return hasPermission(permission)
  }

  return {
    permissions,
    can,
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
  }
}
