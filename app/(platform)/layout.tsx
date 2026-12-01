import PlatformSidebar from "@/components/platform/PlatformSidebar";
import type { ReactNode } from "react"

const PlatformLayout = ({
    children,
}: Readonly<{children: ReactNode}>
) => {
  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <PlatformSidebar/>

      <div className="min-w-0 flex-1">
        {children}
      </div>
    </div>
  )
}

export default PlatformLayout;
