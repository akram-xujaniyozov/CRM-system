import type { Request } from 'express';
import type { Permission, UserRole } from '../constants/permissions.js';

export interface JwtPayload {
  sub: string;
  tv: number;
}

export interface AuthUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  isActive: boolean;
  mustChangePassword: boolean;
  tokenVersion: number;
  permissions: Permission[];
}

export type AuthenticatedRequest = Request & {
  user: AuthUser;
};
