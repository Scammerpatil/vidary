import { SideNavItem } from "@/Types";
import {
  IconLayoutDashboard,
  IconMessageChatbot,
  IconVideo,
  IconLibrary,
  IconClock,
  IconChartBar,
  IconSettings,
  IconHelp,
} from "@tabler/icons-react";

export const SIDENAV_ITEMS: SideNavItem[] = [
  {
    title: "Dashboard",
    path: "/user/dashboard",
    icon: <IconLayoutDashboard width="22" height="22" />,
  },
  {
    title: "Create Video",
    path: "/user/create",
    icon: <IconMessageChatbot width="22" height="22" />,
  },
  {
    title: "My Videos",
    path: "/user/videos",
    icon: <IconVideo width="22" height="22" />,
  },
  {
    title: "Video Library",
    path: "/user/library",
    icon: <IconLibrary width="22" height="22" />,
  },
  {
    title: "Generation History",
    path: "/user/history",
    icon: <IconClock width="22" height="22" />,
  },
  {
    title: "Usage & Limits",
    path: "/user/usage",
    icon: <IconChartBar width="22" height="22" />,
  },
  {
    title: "Settings",
    path: "/user/settings",
    icon: <IconSettings width="22" height="22" />,
  },
  {
    title: "Help & Support",
    path: "/user/support",
    icon: <IconHelp width="22" height="22" />,
  },
];
