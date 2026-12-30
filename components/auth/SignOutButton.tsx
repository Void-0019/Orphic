"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

import { authClient } from "@/lib/auth-client";

const SignOutButton = () => {

    const router = useRouter();

    const [isSigningOut, setIsSigningOut] = useState(false);
    const [serverError, setServerError] = useState<string | null>(null);

    const submittingRef = useRef(false);

    const handleSignOut = async () => {
    if (submittingRef.current) return;

    submittingRef.current = true;
    setIsSigningOut(true);
    setServerError(null);

    try {
      const { error } = await authClient.signOut();

      if (error) {
        setServerError(error.message || "Unable to sign out. Please try again.");
        return;
      }

      router.replace("/sign-in");
      router.refresh();
    } catch {
      setServerError("Something went wrong while signing out.");
    } finally {
      submittingRef.current = false;
      setIsSigningOut(false);
    }
  };

  return (
    <div>
      <button
        type="button"
        onClick={handleSignOut}
        disabled={isSigningOut}
        aria-busy={isSigningOut}
        className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-surface-raised focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSigningOut ? "Signing out..." : "Sign out"}
      </button>

      {serverError && (
        <p role="alert" className="mt-2 text-sm text-red-400">
          {serverError}
        </p>
      )}
    </div>
  );
}

export default SignOutButton;
