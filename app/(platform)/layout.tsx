import type { ReactNode } from "react"

const PlatformLayout = ({
    children,
}: Readonly<{children: ReactNode}>
) => {
  return (
    <div className="min-h-screen bg-background text-foreground">
        {children}
    </div>
  )
}

export default PlatformLayout;
