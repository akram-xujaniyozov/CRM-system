/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

import type { SidebarItemsType } from "@/shared/types";

export type SidebarGroupProps = {
  sidebarTitle?: string;
  items: SidebarItemsType[];
  isCollapse: boolean;
  onLogout: () => void;
  onNavigateProfile: () => void;
};

export type SidebarGroupTokens = {
  root: string;
  header: string;
  logo: string;
  logoCollapsed: string;
  logoExpanded: string;
  content: string;
  menu: string;
  footer: string;
  trigger: string;
  triggerCollapsed: string;
  triggerExpanded: string;
  avatarFallback: string;
  userInfo: string;
  userName: string;
  userRole: string;
  menuItemLabel: string;
  logoutLabel: string;
  logoutIcon: string;
  dropdownContent: string;
};
