import Link from "next/link";
import { platformNavigationItems } from "./platformNavigation";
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

// Define the structure of every navigation item.
type NavigationItem = {
    label: string;
    icon: LucideIcon;
    href?: string;
    status: "active" | "planned";
    dividerBefore?: boolean;
};

// Keep all navigation items in one reusable data structure.
const navigationItems: NavigationItem[] = [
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

const baseItemStyles = "flex min-h-11 w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors";

const PlatformSidebar = () => {
  return (
    <aside className="hidden min-h-screen w-56 shrink-0 flex-col border-r border-border bg-surface px-3 py-6 md:flex">

        {/* Brand */}
        <Link href="/"
        aria-label="Orphic home"
        className="mb-10 ml-2 w-fit rounded-sm text-2xl font-semibold tracking-tight text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
        orphic<span className="text-accent">.</span>
        </Link>

        {/* Navigation heading */}
        <p className="mb-4 px-3 text-[10px] font-medium uppercase tracking-[0.2em] text-muted">Your space</p>

        {/* Navigation items */}
        <nav aria-label="Platform navigation">
            <ul className="space-y-1">
                {platformNavigationItems.map((item) =>{
                    const Icon = item.icon;

                    return (
                        <li key={item.label}
                        className={
                            item.dividerBefore? "mt-4 border=t border-border pt-4" : ""
                        }>
                            {item.status === "active" && item.href ? (
                                <Link href={item.href}
                                aria-current="page"
                                className={`${baseItemStyles} border border-accent/20 bg-accent/10 text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`}>
                                    <Icon size={19} strokeWidth={1.8} aria-hidden="true"/>

                                    <span className="font-medium">{item.label}</span>
                                </Link>
                            ):(
                                <span aria-disabled="true"
                                title={`${item.label} is planned`}
                                className={`${baseItemStyles} cursor-default text-muted/75`}>
                                    <Icon size={19} strokeWidth={1.7} aria-hidden="true"/>

                                    <span className="flex-1">{item.label}</span>

                                    <span className="uppercase text-[9px] tracking-wider text-muted/60">Soon</span>
                                </span>
                            )}
                        </li>
                    );
                })}
            </ul>
        </nav>

                {/* Sidebar footer */}
                <div className="mt-auto border-t border-border px-3 pt-5">
                    <p className="text-xs text-muted">People. Ideas. Moments.</p>
                    <p className="mt-1 text-[10px] tracking-wider text-accent">TOGETHER.</p>
                </div>

    </aside>
  )
}

export default PlatformSidebar;
