import { Prisma } from "@/generated/prisma/client";

import { profileSchema } from "@/features/profiles/schemas";
import type { ProfileFormValues } from "@/features/profiles/schemas";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

// Validate the request body before using it.
async function validateProfileBody(request: Request):
    Promise<
    | {success: true; data: ProfileFormValues}
    | {success: false; response: Response}
    > {
    let body: unknown;

    try{
        body = await request.json();
    } catch {
        return{
        success: false,
        response: Response.json(
            {error: "Request body must contain valid JSON."},
            {status: 400}
        ),
    };
}

    const result = profileSchema.safeParse(body);

    if(!result.success){
        return{
            success: false,
            response: Response.json(
                {
                    error: "Invalid profile information.",
                    issues: result.error.issues.map((issue) => ({
                        field: issue.path.join("."),
                        message: issue.message,
                    })),
                },
                {status: 400}
            ),
        };
    }

    return {
        success: true,
        data: result.data,
    };
}

// Check whether an error is a known Prisma request error.
function isPrismaKnownError(
    error: unknown
): error is Prisma.PrismaClientKnownRequestError{
    return error instanceof Prisma.PrismaClientKnownRequestError;
}


// Identify the fields involved in a unique constraint violation.
function asRecord(
  value: unknown
): Record<string, unknown> | null {
  if (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  ) {
    return value as Record<string, unknown>;
  }

  return null;
}

function getConstraintTargets(
  error: Prisma.PrismaClientKnownRequestError
): string[] {
  const targets: string[] = [];

  const meta = asRecord(error.meta);

  // Standard Prisma error metadata
  const target = meta?.target;

  if (Array.isArray(target)) {
    targets.push(
      ...target.filter(
        (value): value is string => typeof value === "string"
      )
    );
  } else if (typeof target === "string") {
    targets.push(target);
  }

  // Prisma 7 driver adapter metadata
  const driverAdapterError = asRecord(meta?.driverAdapterError);
  const cause = asRecord(driverAdapterError?.cause);
  const constraint = asRecord(cause?.constraint);

  const fields = constraint?.fields;

  if (Array.isArray(fields)) {
    targets.push(
      ...fields.filter(
        (value): value is string => typeof value === "string"
      )
    );
  }

  const index = constraint?.index;

  if (typeof index === "string") {
    targets.push(index);
  }

  return [...new Set(targets)];
}


// Convert database errors into safe HTTP responses.
function handleProfileError(error: unknown): Response {
    if(isPrismaKnownError(error)){
        if(error.code === "P2002"){
            const targets = getConstraintTargets(error).map((target) => 
                target.toLowerCase()
            );

        if(targets.some((target) => target.includes("username"))) {
            return Response.json(
                {error: "This username is already taken."},
                {status: 409}
            );
        }

        if(targets.some((target) => target.toLowerCase().includes("userid"))) {
            return Response.json(
                {error: "A profile already exists for this account."},
                {status: 409}
            );
        }

        return Response.json(
            {error: "A profile with these details already exists."},
            {status: 409}
        );
        }

        if(error.code === "P2025") {
            return Response.json(
                {error: "Profile not found."},
                {status: 404}
            );
        }
    }

    return Response.json(
        {error: "An unexpected error occurred. Please try again."},
        {status: 500}
    );
}


// Create a profile during onboarding.
export async function POST(request: Request): Promise<Response> {
    try{
        // 1. Authenticate the request.
        const session = await auth.api.getSession({
            headers: request.headers,
        });

        if(!session){
            return Response.json(
                {error: "Authentication required."},
                {status: 401}
            );
        }

        // 2. Validate the request body.
        const parsed = await validateProfileBody(request);

        if(!parsed.success){
            return parsed.response;
        }

        // 3. Check whether this user already has a profile.
        const existingProfile = await prisma.profile.findUnique({
            where: {
                userId: session.user.id,
            },
            select: {
                id: true,
            },
        });

        if(existingProfile) {
            return Response.json(
                {error: "A profile already exists for this account."},
                {status: 409}
            );
        }

        // 4. Create the profile using the authenticated user's ID.
        const profile = await prisma.profile.create({
            data: {
                userId: session.user.id,
                username: parsed.data.username,
                bio: parsed.data.bio,
            },
            select: {
                username: true,
                bio: true,
            },
        });

        // 5. Return only the required profile information.
        return Response.json(
            {profile},
            {status: 201}
        );
    } catch(error){
        return handleProfileError(error);
    }
}

// Update the authenticated user's existing profile.
export async function PATCH(request: Request): Promise<Response> {
  try {
    // 1. Authenticate the request.
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    if (!session) {
      return Response.json(
        { error: "Authentication required." },
        { status: 401 }
      );
    }

    // 2. Validate the request body.
    const parsed = await validateProfileBody(request);

    if (!parsed.success) {
      return parsed.response;
    }

    // 3. Find the existing profile belonging to this user.
    const existingProfile = await prisma.profile.findUnique({
      where: {
        userId: session.user.id,
      },
      select: {
        id: true,
      },
    });

    if (!existingProfile) {
      return Response.json(
        { error: "Profile not found." },
        { status: 404 }
      );
    }

    // 4. Update using the authenticated user's ID.
    const profile = await prisma.profile.update({
      where: {
        userId: session.user.id,
      },
      data: {
        username: parsed.data.username,
        bio: parsed.data.bio,
      },
      select: {
        username: true,
        bio: true,
      },
    });

    // 5. Return the updated profile.
    return Response.json(
      { profile },
      { status: 200 }
    );
  } catch (error) {
    return handleProfileError(error);
  }
}