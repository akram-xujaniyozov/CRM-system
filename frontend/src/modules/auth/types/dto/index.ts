import type { TokenResponseDto, UserRole } from "@/shared/lib/api";

export type LoginRequestDto = {
  email: string;
  password: string;
};

export type AuthUserDto = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  mustChangePassword: boolean;
};

export type LoginResponseDto = TokenResponseDto & {
  user: AuthUserDto;
};
export type LogoutResponse = null;
