import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays } from "lucide-react";

import { prisma } from "@/lib/prisma";

// This page performs a request-time database lookup.
export const instant = false;

type ProfilePageProps = {
    params: Promise<{
        username: string;
    }>;
};

function getInitials(name: string): string {
    const parts = name.trim().split(/\s+/).filter(Boolean);

    const initials = parts
        .slice(0, 2)
        .map((part) => part.charAt(0))
        .join("")
        .toUpperCase();

        return initials || "0";
}

function formatJoinDate(date: Date): string {
    return new Intl.DateTimeFormat("en", {
        month: "long",
        year: "numeric",
    }).format(date);
}

const ProfilePage = async ({
    params,
}: ProfilePageProps) => {
    // Resolve asynchronus route parameters.
    const {username} = await params;

    // Find the profile and fetch only public user information.
    const profile = await prisma.profile.findUnique({
        where: {
            username: username.toLowerCase(),
        },
        select: {
            username: true,
            bio: true,
            user: {
                select: {
                    name: true,
                    image: true,
                    createdAt: true,
                },
            },
        },
    });

    // Return 404 if the profile doesn't exist.
    if(!profile){
        notFound();
    }

    const displayName = profile.user.name.trim() || profile.username;
    const initials = getInitials(displayName);

  return (
    <main className="min-h-screen bg-background px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto w-full max-w-3xl">

        {/* Header */}
        <header className="mb-10 flex items-center justify-between">
          <Link
            href="/"
            className="rounded-sm font-display text-2xl text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            orphic<span className="text-accent">.</span>
          </Link>

          <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted">
            Public profile
          </span>
        </header>

        {/* Profile identity */}
        <section
          aria-label={`${displayName}'s profile`}
          className="rounded-2xl border border-border bg-surface p-6 sm:p-10"
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start">

            {/* Avatar */}
            <div
              className="flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-full border border-accent/20 bg-accent/10 text-2xl font-medium text-accent"
              aria-label={
                profile.user.image
                  ? undefined
                  : `${displayName}'s initials`
              }
              role={profile.user.image ? undefined : "img"}
            >
              {profile.user.image ? (
                // Avatar URLs may come from external Better Auth providers.
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={profile.user.image}
                  alt={`${displayName}'s avatar`}
                  className="size-full object-cover"
                />
              ) : (
                initials
              )}
            </div>

            {/* Name and username */}
            <div className="min-w-0 flex-1">
              <h1 className="wrap-break-word font-display text-3xl font-normal text-foreground sm:text-4xl">
                {displayName}
              </h1>

              <p className="mt-2 text-sm text-accent">
                @{profile.username}
              </p>

              {/* Bio */}
              {profile.bio && (
                <p className="mt-5 max-w-xl whitespace-pre-wrap wrap-break-word text-sm leading-7 text-muted">
                  {profile.bio}
                </p>
              )}

              {/* Account creation date */}
              <div className="mt-6 flex items-center gap-2 text-xs text-muted">
                <CalendarDays
                  size={15}
                  strokeWidth={1.7}
                  aria-hidden="true"
                />

                <span>
                  Joined {formatJoinDate(profile.user.createdAt)}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Fragments section */}
        <section
          aria-labelledby="fragments-heading"
          className="mt-10"
        >
          <div className="border-b border-border pb-4">
            <h2
              id="fragments-heading"
              className="font-display text-2xl text-foreground"
            >
              Fragments
            </h2>

            <p className="mt-2 text-sm text-muted">
              Thoughts, ideas and moments shared by {displayName}.
            </p>
          </div>

          {/* Future fragments feed */}
          <div className="mt-6 flex min-h-52 flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-surface/50 px-6 py-10 text-center">
            <span className="font-display text-xl text-foreground">
              A space for expression.
            </span>

            <p className="mt-3 max-w-sm text-sm leading-6 text-muted">
              Fragments shared by {displayName} will appear here.
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-12 border-t border-border pt-6 text-center">
          <p className="font-display text-lg text-muted">
            People. Ideas. Moments. Together.
          </p>
        </footer>

      </div>
    </main>
  )
}

export default ProfilePage;
