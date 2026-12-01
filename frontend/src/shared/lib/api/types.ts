/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

import type { SelectOption, StatusSelectMessageType } from "@/shared/types";

export type EditData<T> = {
  url: string;
  item: T;
};

export type LangValue = {
  uz: string;
  ru: string;
  en: string;
};

export type TranslateData = Record<string, LangValue>;

export type PaginationType = {
  total_pages: number;
  current_page: number;
  total_items: number;
  has_next_page: boolean;
  has_previous_page: boolean;
};

export type ResponseData<T> = {
  data: T[];
};

export type ResponseDataWithPagination<T> = {
  data: T[];
  pagination: PaginationType;
  status: string;
  date: string;
};

export type DeleteType = {
  status: string;
  id: string;
};

export type EnabledQuery = {
  enabledLoad?: boolean;
  staleTime?: number;
  params?: Record<string, string>;
};

export type EnumsStatusType = SelectOption & {
  status: StatusSelectMessageType;
};

export type ErrorResponseDto = {
  message: string;
  status: number;
  path: string;
  date: string;
};

export type UserRole = "ADMIN" | "MANAGER" | "EMPLOYEE";

export type TokenResponseDto = {
  accessToken: string;
};
