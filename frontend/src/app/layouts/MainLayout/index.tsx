/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

import { PanelLeftClose, PanelRightClose } from "lucide-react";
import React from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { mainLayoutTokens } from "./MainLayout.tokens";
import { useLogout } from "@/modules/auth/hooks";
import { SidebarGroup } from "@/shared/components/custom";
import { Button, SidebarProvider } from "@/shared/components/ui";
import { ROUTES, sidebarList } from "@/shared/constants";

export const MainLayout = () => {
  const [isCollapse, setIsCollapse] = React.useState(false);
  const navigate = useNavigate();
  const { logout } = useLogout();
  return (
    <aside className={mainLayoutTokens.root}>
      <SidebarProvider
        className={mainLayoutTokens.wrapper}
        style={
          {
            "--sidebar-width": isCollapse ? "5rem" : "16rem",
          } as React.CSSProperties
        }
      >
        <SidebarGroup
          sidebarTitle="Webtexno Mini CRM"
          items={sidebarList}
          isCollapse={isCollapse}
          onLogout={logout}
          onNavigateProfile={() => navigate(ROUTES.PROFILE, { replace: true })}
        />
      </SidebarProvider>
      <main className={mainLayoutTokens.main}>
        <Button
          className="w-fit self-start bg-neutral-10 hover:bg-transparent shadow-none [&_svg]:size-5 [&_svg]:text-dark-40 p-0"
          onClick={() => setIsCollapse((prev) => !prev)}
        >
          {isCollapse ? <PanelRightClose /> : <PanelLeftClose />}
        </Button>
        <div className="flex-1 min-w-0">
          <Outlet />
        </div>
      </main>
    </aside>
  );
};
