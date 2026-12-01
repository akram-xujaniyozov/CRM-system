export interface JwtPayload {
  sub: string;
  tv: number;
}

export interface AuthUser {
  id: string;
  email: string;
  role: 'ADMIN' | 'MANAGER' | 'EMPLOYEE';
  tokenVersion: number;
}

export type AuthenticatedRequest = Request & {
  user: AuthUser;
};
