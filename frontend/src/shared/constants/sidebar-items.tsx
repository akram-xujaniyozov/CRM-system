import { LayoutDashboard, Users, Contact, ClipboardList } from "lucide-react";

import { ROUTES } from "./routes";
import type { SidebarItemsType } from "@/shared/types";

export const sidebarList: SidebarItemsType[] = [
  {
    title: "Dashboard",
    path: ROUTES.DASHBOARD,
    icon: <LayoutDashboard className="size-[18px]" />,
  },
  {
    title: "Mijozlar",
    path: ROUTES.CLIENTS,
    icon: <Contact className="size-[18px]" />,
  },
  {
    title: "Vazifalar",
    path: ROUTES.TASKS,
    icon: <ClipboardList className="size-[18px]" />,
  },
  {
    title: "Foydalanuvchilar",
    path: ROUTES.USERS,
    icon: <Users className="size-[18px]" />,
  },
];
