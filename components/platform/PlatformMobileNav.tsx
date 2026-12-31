import Link from "next/link";
import { Menu } from "lucide-react";
import { platformNavigationItems } from "./platformNavigation";
import SignOutButton from "@/components/auth/SignOutButton";

const PlatformMobileNav = () => {
  return (
    <header className="sticky top-0 z-40 flex items-center justify-between gap-3 border-b border-border bg-surface/95 px-4 py-3 backdrop-blur-md md:hidden">

        {/* Wordmark */}
        <Link href="/pulse">
        orphic <span className="text-accent">.</span>
        </Link>

        <div className="flex items-center gap-3">
            <span className="text-sm text-muted">Pulse</span>

            {/* Mobile navigation menu */}
            <details className="relative">
                <summary className="flex size-10 cursor-pointer list-none items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:bg-surface-raised focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
                    <Menu size={20} aria-hidden="true"/>
                    <span className="sr-only">Toggle platform navigation</span>
                </summary>

                <nav aria-label="Mobile platform navigation"
                className="absolute right-0 top-full z-50 mt-3 w-72 max-w-[calc(100vw-2rem)] rounded-xl border border-border bg-surface p-3 shadow-2xl"
                >
                    <p className="mb-3 px-3 text-[10px] font-medium uppercase tracking-[0.2em] text-muted">Your space</p>

                    <ul className="space-y-1">
                        {platformNavigationItems.map((item) => {
                            const Icon = item.icon;

                            return(
                                <li key={item.label}
                                className={
                                    item.dividerBefore? "mt-3 border-t border-border pt-3" : ""
                                }
                                >
                                {item.status === "active" && item.href?(
                                    <Link href={item.href}
                                    className="flex min-h-11 items-center gap-3 rounded-lg border border-accent/20 bg-accent/10 px-3 py-2.5 text-sm font-medium text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                                    >
                                    <Icon size={19} aria-hidden="true" /> 
                                    {item.label}
                                    </Link>
                                ):(
                                    <span aria-disabled="true"
                                    className="flex min-h-11 items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted/75"
                                    >
                                      <Icon size={19} aria-hidden="true" />   

                                      <span className="flex-1">
                                        {item.label}
                                      </span>

                                      <span className="uppercase text-[9px] tracking-wider text-muted/60">Soon</span>
                                    </span>
                                )}
                                </li>
                            );
                        })}
                    </ul>
                    <div className="mt-3 border-t border-border pt-3">
                        <SignOutButton />
                    </div>
                </nav>
            </details>
        </div>
    </header>
  )
}

export default PlatformMobileNav
