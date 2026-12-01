/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

import { User, LogOut } from "lucide-react";
import { sidebarGroupTokens as tokens } from "./SidebarGroup.tokens";
import type { SidebarGroupProps } from "./SidebarGroup.types";
import { NavButton } from "../../ui/navbutton";
import { AvatarGroup } from "../AvatarGroup";
import { Dropdown } from "../Dropdown";
import {
  Sidebar as RootSidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup as SidebarGroupComponent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  Separator,
  Button,
  Typography,
  Headline,
} from "@/shared/components/ui";
import { cn } from "@/shared/utils";

export const SidebarGroup = ({
  sidebarTitle,
  items,
  isCollapse,
  onLogout,
  onNavigateProfile,
}: SidebarGroupProps) => {
  return (
    <RootSidebar className={tokens.root}>
      <SidebarHeader className={tokens.header}>
        <Headline variant="h5">{sidebarTitle}</Headline>
      </SidebarHeader>
      <Separator />
      <SidebarContent className={tokens.content}>
        <SidebarGroupComponent>
          <SidebarMenu className={tokens.menu}>
            {items.map((item) => (
              <SidebarMenuItem key={item.path}>
                <NavButton {...item} isCollapse={isCollapse} />
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroupComponent>
      </SidebarContent>
      <Separator />
      <SidebarFooter className={tokens.footer}>
        <Dropdown
          trigger={
            <Button
              variant="outline"
              className={cn(
                tokens.trigger,
                isCollapse ? tokens.triggerCollapsed : tokens.triggerExpanded,
              )}
            >
              <AvatarGroup
                fallback="SA"
                classNames={{
                  fallback: tokens.avatarFallback,
                }}
              />
              {!isCollapse && (
                <div className={tokens.userInfo}>
                  <Typography
                    variant="p"
                    weight="font-medium"
                    className={tokens.userName}
                  >
                    Sardor Aliyev
                  </Typography>
                  <Typography
                    variant="span"
                    weight="font-light"
                    className={tokens.userRole}
                  >
                    Administrator
                  </Typography>
                </div>
              )}
            </Button>
          }
          groups={[
            {
              items: [
                {
                  label: "Mening Profilim",
                  icon: <User />,
                  className: tokens.menuItemLabel,
                  onClick: onNavigateProfile,
                },
                {
                  label: "Tizimdan chiqish",
                  icon: <LogOut className={tokens.logoutIcon} />,
                  className: tokens.logoutLabel,
                  onClick: onLogout,
                },
              ],
            },
          ]}
          className={tokens.dropdownContent}
        />
      </SidebarFooter>
    </RootSidebar>
  );
};
