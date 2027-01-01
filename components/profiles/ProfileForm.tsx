"use client";

import { useRef, useState, type ComponentProps } from "react";
import { UserRound } from "lucide-react";

import {
    profileSchema,
    type ProfileFormInput
} from "@/features/profiles/schemas";

type ProfileField = keyof ProfileFormInput;

type FieldErrors = Partial<Record<ProfileField, string>>;

type ProfileFormProps = {
  mode?: "create" | "edit";
  initialValues?: ProfileFormInput;
};

const defaultValues: ProfileFormInput = {
    username: "",
    bio: "",
};

function getResponseError(payload: unknown): string | null {
    if(
        typeof payload === "object" &&
        payload !== null &&
        "error" in payload &&
        typeof payload.error === "string"
    ) {
        return payload.error;
    }

    return null;
}

const ProfileForm = ({
  mode = "create",
  initialValues = defaultValues,
}: ProfileFormProps) => {
    const [values, setValues] = useState<ProfileFormInput>(initialValues);
    const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
    const [serverError, setServerError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const submittingRef = useRef(false);

    const updateField = (field: ProfileField, value: string) => {
        setValues((current) => ({
            ...current,
            [field]: value,
        }));

        setFieldErrors((current) => {
            const updated = {...current};
            delete updated[field];
            return updated;
        });

        setServerError(null);
    };

    const handleSubmit: ComponentProps<"form">["onSubmit"] = async(event) => {
        event.preventDefault();

        if(submittingRef.current) return;

        setServerError(null);
        setFieldErrors({});

        // Validate and normalize the form values.
        const result = profileSchema.safeParse(values);

        if(!result.success){
            const errors: FieldErrors = {};

            for(const issue of result.error.issues){
                const field = issue.path[0];

                if(field === "username" || field === "bio"){
                    errors[field] ??= issue.message;
                }
            }

            setFieldErrors(errors);
            return;
        }

        submittingRef.current = true;
        setIsSubmitting(true);

        try {
            const response = await fetch("/api/profile", {
                method: mode === "edit" ? "PATCH" : "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                // Send the bio as a string. The API's Zod schema
                // will trim it and convert an empty value to null.
                body: JSON.stringify({
                    username: result.data.username,
                    bio: values.bio ?? "",
                }),
            });

            const payload: unknown = await response
                .json()
                .catch(() => null);

            if(!response.ok){
                setServerError(
                    getResponseError(payload) ?? (response.status === 409
                        ? "This username may already be taken. Try another one."
                        : "Unable to save your profile. Please try again."
                    )
                );
                return;
            }

            const destination = 
              mode === "edit" ? `/u/${encodeURIComponent(result.data.username)}` : "/pulse";

            window.location.assign(destination);
        } catch {
            setServerError(
                "Something went wrong while saving your profile. Please try again."
            );
        } finally {
            submittingRef.current = false;
            setIsSubmitting(false);
        }
    };

    const inputStyles = "mt-2 w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/30";
    const previewUsername = values.username.trim().toLowerCase() || "your_username";
    const previewBio = values.bio?.trim() || "Tell the Orphic community something about yourself...";
  return (
    <section className="mx-auto flex min-h-screen w-full max-w-5xl flex-col justify-center px-5 py-12 sm:px-8">
      {/* Heading */}
      <div className="mb-10 text-center">
        <p className="font-display text-2xl text-foreground">
          orphic<span className="text-accent">.</span>
        </p>

        <p className="mt-8 text-xs font-medium uppercase tracking-[0.2em] text-accent">
          Your identity, your space
        </p>

        <h1 className="mt-3 font-display text-4xl font-normal tracking-tight text-foreground sm:text-5xl">
              {mode === "edit" ? "Edit your identity" : "Create your identity"}
        </h1>

        <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-muted">
          Choose how people discover and recognise you across Orphic.
        </p>

      </div>

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Profile form */}
        <div className="rounded-2xl border border-border bg-surface p-5 sm:p-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            aria-busy={isSubmitting}
            className="space-y-6"
          >
            {/* Username */}
            <div>
              <label
                htmlFor="username"
                className="text-sm font-medium text-foreground"
              >
                Username
              </label>

              <div className="mt-2 flex overflow-hidden rounded-lg border border-border bg-background transition-colors focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/30">
                <span className="flex items-center border-r border-border px-4 text-sm text-muted">
                  @
                </span>

                <input
                  id="username"
                  name="username"
                  type="text"
                  autoComplete="username"
                  placeholder="your_username"
                  value={values.username}
                  onChange={(event) =>
                    updateField("username", event.target.value)
                  }
                  maxLength={24}
                  required
                  aria-invalid={Boolean(fieldErrors.username)}
                  aria-describedby={
                    fieldErrors.username
                      ? "username-guidance username-error"
                      : "username-guidance"
                  }
                  className="w-full bg-transparent px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted/70"
                />
              </div>

              <p
                id="username-guidance"
                className="mt-2 text-xs leading-5 text-muted"
              >
                3-24 characters. Letters, numbers and underscores only.
                Your username will be stored in lowercase.
              </p>

              {fieldErrors.username && (
                <p
                  id="username-error"
                  className="mt-2 text-sm text-red-400"
                >
                  {fieldErrors.username}
                </p>
              )}
            </div>

            {/* Bio */}
            <div>
              <label
                htmlFor="bio"
                className="text-sm font-medium text-foreground"
              >
                Bio <span className="text-muted">(optional)</span>
              </label>

              <textarea
                id="bio"
                name="bio"
                rows={4}
                maxLength={160}
                placeholder="Tell the Orphic community something about yourself..."
                value={values.bio ?? ""}
                onChange={(event) =>
                  updateField("bio", event.target.value)
                }
                aria-invalid={Boolean(fieldErrors.bio)}
                aria-describedby={
                  fieldErrors.bio ? "bio-count bio-error" : "bio-count"
                }
                className={`${inputStyles} resize-none`}
              />

              <div className="mt-2 flex justify-between gap-3">
                <p
                  id="bio-count"
                  className="text-xs text-muted"
                >
                  A little introduction about you.
                </p>

                <span
                  className="shrink-0 text-xs tabular-nums text-muted"
                  aria-live="polite"
                >
                  {(values.bio ?? "").length}/160
                </span>
              </div>

              {fieldErrors.bio && (
                <p
                  id="bio-error"
                  className="mt-2 text-sm text-red-400"
                >
                  {fieldErrors.bio}
                </p>
              )}
            </div>

            {/* Server error */}
            {serverError && (
              <p
                role="alert"
                className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
              >
                {serverError}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-lg bg-accent px-4 py-3 text-sm font-semibold text-background transition-colors hover:bg-[#b09cff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Saving..." : mode === "edit" ? "Save changes" : "Save and continue"}
            </button>

            <p className="text-center text-xs text-muted">
              You can make changes to your profile later.
            </p>
          </form>
        </div>

        {/* Live profile preview */}
        <aside className="flex flex-col">
          <div className="mb-4">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">
              Live preview
            </p>

            <h2 className="mt-2 font-display text-2xl text-foreground">
              Your profile
            </h2>
          </div>

          <div className="flex-1 rounded-2xl border border-border bg-surface p-6 sm:p-8">
            {/* Preview identity */}
            <div className="flex items-center gap-4">
              <div className="flex size-16 shrink-0 items-center justify-center rounded-full border border-accent/20 bg-accent/10 text-accent">
                <UserRound size={29} strokeWidth={1.5} aria-hidden="true" />
              </div>

              <div className="min-w-0">
                <p className="font-medium text-foreground">
                  Your Orphic identity
                </p>

                <p className="mt-1 truncate text-sm text-muted">
                  @{previewUsername}
                </p>
              </div>
            </div>

            {/* Preview bio */}
            <div className="mt-7 border-t border-border pt-6">
              <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted">
                About
              </p>

              <p className="whitespace-pre-wrap wrap-break-word text-sm leading-7 text-foreground">
                {previewBio}
              </p>
            </div>

            {/* Preview footer */}
            <div className="mt-8 border-t border-border pt-5">
              <p className="text-xs text-muted">
                Your space. Your voice. Your identity.
              </p>

              <p className="mt-2 font-display text-xl text-accent">
                orphic.
              </p>
            </div>
          </div>

          <p className="mt-4 text-center text-xs text-muted">
            Avatar customization will be available later.
          </p>
        </aside>
      </div>
    </section>
  )
}

export default ProfileForm;
