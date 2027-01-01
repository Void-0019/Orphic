import { headers } from "next/headers";
import { redirect } from "next/navigation";

import ProfileForm from "@/components/profiles/ProfileForm";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const instant = false;

const EditProfilePage = async () => {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if(!session){
        redirect("/sign-in");
    }

const profile = await prisma.profile.findUnique({
    where: {
        userId: session.user.id,
    },
    select: {
      username: true,
      bio: true,
    },
    });

    if(!profile){
        redirect("/onboarding");
    }

  return (
    <ProfileForm
        mode="edit"
        initialValues={{
            username: profile.username,
            bio: profile.bio ?? "",
        }}
    />
  );
}

export default EditProfilePage;
