"use client";

import Link from "next/link";
import { useRef, useState,} from "react";

import { authClient } from "@/lib/auth-client";
import {
  signInSchema,
  type SignInFormValues,
} from "@/features/auth/schemas";

type SignInField = keyof SignInFormValues;

type FieldErrors = Partial<Record<SignInField, string>>;

const initialValues: SignInFormValues = {
  email: "",
  password: "",
};

function getSignInErrorMessage(
  code?: string,
  status?: number
): string {
  if (
    status === 401 ||
    code === "INVALID_EMAIL_OR_PASSWORD" ||
    code === "INVALID_PASSWORD" ||
    code === "USER_NOT_FOUND" ||
    code === "CREDENTIAL_ACCOUNT_NOT_FOUND"
  ) {
    return "Email or password is incorrect. Please try again.";
  }

  return "Unable to sign in. Please try again.";
}


const SignInForm = () => {

  const [values, setValues] = useState<SignInFormValues>(initialValues);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submittingRef = useRef(false);

  const updateField = (field: SignInField, value: string) => {
    setValues((current) => ({
      ...current,
      [field]: value,
    }));

    setFieldErrors((current) => {
      const updated = { ...current };
      delete updated[field];
      return updated;
    });

    setServerError(null);
  };

  const handleSubmit : React.ComponentProps<"form">["onSubmit"] = async (event) => {
    event.preventDefault();

    if (submittingRef.current) return;

    setServerError(null);
    setFieldErrors({});

    // Validate form values
    const result = signInSchema.safeParse(values);

    if (!result.success) {
      const errors: FieldErrors = {};

      for (const issue of result.error.issues) {
        const field = issue.path[0];

        if (
          typeof field === "string" &&
          ["email", "password"].includes(field)
        ) {
          const key = field as SignInField;
          errors[key] ??= issue.message;
        }
      }

      setFieldErrors(errors);
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);

    try {
      const { error } = await authClient.signIn.email({
        email: result.data.email,
        password: result.data.password,
      });

      if (error) {
        setServerError(getSignInErrorMessage(error.code, error.status));
        return;
      }

      // Full navigation avoids the client-side rendering hang after authentication.
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.assign("/pulse");
    } catch {
      setServerError(
        "Something went wrong while signing in. Please try again."
      );
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const inputStyles = "mt-2 w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/30";


  return (
    <section className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center px-6 py-12">
      <div className="mb-8">
        <p className="font-display text-2xl text-foreground">Orphic</p>

        <h1 className="mt-8 font-display text-4xl font-normal tracking-tight text-foreground">
          Welcome back
        </h1>

        <p className="mt-3 text-sm leading-6 text-muted">
          Sign in to continue your conversations.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        aria-busy={isSubmitting}
        className="space-y-5"
      >
        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="text-sm font-medium text-foreground"
          >
            Email address
          </label>

          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={values.email}
            onChange={(event) => updateField("email", event.target.value)}
            required
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "email-error" : undefined}
            className={inputStyles}
          />

          {fieldErrors.email && (
            <p id="email-error" className="mt-2 text-sm text-red-400">
              {fieldErrors.email}
            </p>
          )}
        </div>

        {/* Password */}
        <div>
          <label
            htmlFor="password"
            className="text-sm font-medium text-foreground"
          >
            Password
          </label>

          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            value={values.password}
            onChange={(event) => updateField("password", event.target.value)}
            minLength={8}
            maxLength={128}
            required
            aria-invalid={Boolean(fieldErrors.password)}
            aria-describedby={
              fieldErrors.password ? "password-error" : undefined
            }
            className={inputStyles}
          />

          {fieldErrors.password && (
            <p id="password-error" className="mt-2 text-sm text-red-400">
              {fieldErrors.password}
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
          {isSubmitting ? "Signing in..." : "Sign in"}
        </button>
      </form>

      <p className="mt-7 text-center text-sm text-muted">
        Don&apos;t have an account?{" "}
        <Link
          href="/sign-up"
          className="font-medium text-accent transition-colors hover:text-[#b09cff]"
        >
          Create an account
        </Link>
      </p>
    </section>
  );
}

export default SignInForm;
