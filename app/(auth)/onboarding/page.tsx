import { headers } from "next/headers";
import { redirect } from "next/navigation";

import ProfileForm from "@/components/profiles/ProfileForm";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

// This page requires request-time session and database checks.
export const instant = false;

const OnboardingPage = async () => {
    // 1. Check the authenticated session.
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    // 2. Redirect unauthenticated users.
    if(!session){
        redirect("/sign-in");
    }

    // 3. Check whether this user already has a profile.
    const profile = await prisma.profile.findUnique({
        where: {
            userId: session.user.id,
        },
        select: {
            id: true,
        },
    });

    // 4. Skip onboarding if the profile already exists.
    if(profile){
        redirect("/pulse");
    }

    // 5. Render onboarding for the users without a profile.
  return (
    <ProfileForm />
  )
}

export default OnboardingPage;
