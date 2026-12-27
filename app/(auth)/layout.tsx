import type { ReactNode } from "react";

const Authlayout = ({
    children,
}:Readonly<{
    children: ReactNode;
}>) => {
  return (
      <main className="min-h-screen bg-background text-foreground">
        {children}
      </main>
  );
}

export default Authlayout;
