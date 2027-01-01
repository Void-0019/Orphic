import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

import type { ReactNode } from "react";

import { auth } from "@/lib/auth";
import PlatformSidebar from "@/components/platform/PlatformSidebar";
import PlatformMobileNav from "@/components/platform/PlatformMobileNav";

export const instant = false;

const PlatformLayout = async ({
  children,
}: Readonly<{
  children: ReactNode;
}>) => {
  // Validate the user's session on the server
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  // Redirect unauthenticated users
  if (!session) {
    redirect("/sign-in");
  }

  // Check whether the authenticated user has completed onboarding.
  const profile = await prisma.profile.findUnique({
    where: {
      userId: session.user.id,
    },
    select: {
      id: true,
    },
  });

  // Redirect users who haven't created thier profile.
  if(!profile){
    redirect("/onboarding");
  }

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <div className="mx-auto flex min-h-screen w-full max-w-[1680px]">
        {/* Desktop navigation */}
        <PlatformSidebar />

        {/* Main application area */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Mobile navigation */}
          <PlatformMobileNav />

          {/* Page content */}
          <div className="min-w-0 flex-1">
            <div className="mx-auto w-full max-w-370 min-w-0">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlatformLayout;