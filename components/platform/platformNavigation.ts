import {
  House,
  Compass,
  Users,
  Radio,
  MessageCircle,
  Bell,
  Archive,
  UserRound,
  Settings,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

export type NavigationItem = {
  label: string;
  icon: LucideIcon;
  href?: string;
  status: "active" | "planned";
  dividerBefore?: boolean;
};

export const platformNavigationItems: NavigationItem[] = [
  {
    label: "Pulse",
    icon: House,
    href: "/pulse",
    status: "active",
  },
  {
    label: "Observatory",
    icon: Compass,
    status: "planned",
  },
  {
    label: "Circles",
    icon: Users,
    status: "planned",
  },
  {
    label: "Signals",
    icon: Radio,
    status: "planned",
  },
  {
    label: "Messages",
    icon: MessageCircle,
    status: "planned",
  },
  {
    label: "Notifications",
    icon: Bell,
    status: "planned",
  },
  {
    label: "Archive",
    icon: Archive,
    status: "planned",
  },
  {
    label: "Profile",
    icon: UserRound,
    status: "planned",
  },
  {
    label: "Settings",
    icon: Settings,
    status: "planned",
    dividerBefore: true,
  },
];