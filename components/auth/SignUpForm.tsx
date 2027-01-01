"use client";

import Link from "next/link";
import { useRef, useState} from "react";

import { authClient } from "@/lib/auth-client";
import {
  signUpSchema,
  type SignUpFormValues,
} from "@/features/auth/schemas";

type SignUpField = keyof SignUpFormValues;

type FieldErrors = Partial<Record<SignUpField, string>>;

const initialValues: SignUpFormValues = {
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
};

function getSignUpErrorMessage(code?: string): string {
    switch(code){
        case "USER_ALREADY_EXISTS":
        case "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL":
            return "An account with this email already exists. Try signing in instead.";

        case "PASSWORD_TOO_SHORT":
            return "Password must be at least 8 characters.";

        case "PASSWORD_TOO_LONG":
            return "Password cannot exceed 128 characters.";

        default:
            return "Unable to create your account. Please try again.";
    }
}

const SignUpForm = () => {

    const [values, setValues] = useState<SignUpFormValues>(initialValues);
    const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
    const [serverError, setServerError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const submittingRef = useRef(false);

    const updateField = (field: SignUpField, value: string) => {
        setValues((current) => ({
            ...current,
            [field]: value,
        }));

        setFieldErrors((current) =>{
            const updated = {...current};
            delete updated[field];
            return updated;
        });

        setServerError(null);
    };

    const handleSubmit: React.ComponentProps<"form">["onSubmit"] = async (event) => {
        event.preventDefault();

        if(submittingRef.current) return;

        setServerError(null);
        setFieldErrors({});

        // Validate form values with zod
        const result = signUpSchema.safeParse(values);

        if(!result.success){
            const errors: FieldErrors = {};

            for(const issue of result.error.issues){
                const field = issue.path[0];

                if(
                    typeof field === "string" &&
                    ["name", "email", "password", "confirmPassword"].includes(field)
                ) {
                    const key = field as SignUpField;
                    errors[key] ??= issue.message;
                }
            }

            setFieldErrors(errors);
            return;   
        }

        submittingRef.current = true;
        setIsSubmitting(true);

        try {
            const { error } = await authClient.signUp.email({
                name: result.data.name,
                email: result.data.email,
                password: result.data.password,
            });

            if(error){
                setServerError(getSignUpErrorMessage(error.code));
                return;
            }

            // Full navigation ensures the new session is available
            // when the protected platform layout checks authentication.
            // eslint-disable-next-line @next/next/no-location-assign-relative-destination
            window.location.assign("/onboarding");
        } catch {
            setServerError(
                "Something went wrong while creating your account. Please try again."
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
                Create your account
            </h1>

            <p className="mt-3 text-sm leading-6 text-muted">
                Join Orphic and make space for meaningful conversations.
            </p>
        </div>

        <form
            onSubmit={handleSubmit}
            noValidate
            aria-busy = {isSubmitting}
            className="space-y-5"
        >
            {/* Full name */}
            <div>
                <label htmlFor="name" className="text-sm font-medium text-foreground">
                    Full name
                </label>

                <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your full name"
                    value={values.name}
                    onChange={(event) => updateField("name", event.target.value)}
                    required
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={fieldErrors.name ? "name-error" : undefined}
                    className={inputStyles}
                />

                {fieldErrors.name && (
                    <p id="name-error" className="mt-2 text-sm text-red-400">
                        {fieldErrors.name}
                    </p>
                )}
            </div>

            {/* Email */}
            <div>
                <label htmlFor="email" className="text-sm font-medium text-foreground">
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
                <label htmlFor="password" className="text-sm font-medium text-foreground">
                    Password
                </label>

                <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="new-password"
                    placeholder="At least 8 characters"
                    value={values.password}
                    onChange={(event) => updateField("password", event.target.value)}
                    minLength={8}
                    maxLength={128}
                    required
                    aria-invalid={Boolean(fieldErrors.password)}
                    aria-describedby={fieldErrors.password ? "password-error" : undefined}
                    className={inputStyles}
                />

                {fieldErrors.password && (
                    <p id="password-error" className="mt-2 text-sm text-red-400">
                        {fieldErrors.password}
                    </p>
                )}
            </div>

            {/* Confirm password */}
            <div>
                <label htmlFor="confirmPassword" className="text-sm font-medium text-foreground">
                    Confirm password
                </label>

                <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    autoComplete="new-password"
                    placeholder="Enter your password again"
                    value={values.confirmPassword}
                    onChange={(event) => updateField("confirmPassword", event.target.value)}
                    required
                    aria-invalid={Boolean(fieldErrors.confirmPassword)}
                    aria-describedby={fieldErrors.confirmPassword ? "confirm-password-error" : undefined}
                    className={inputStyles}
                />

                {fieldErrors.confirmPassword && (
                    <p id="confirm-password-error" className="mt-2 text-sm text-red-400">
                        {fieldErrors.confirmPassword}
                    </p>
                )}
            </div>

            {/* Server error */}
            {serverError && (
                <p role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                    {serverError}
                </p>
            )}

            {/* Submit */}
            <button type="submit" disabled={isSubmitting} className="w-full rounded-lg bg-accent px-4 py-3 text-sm font-semibold text-background transition-colors hover:bg-[#b09cff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60">
                {isSubmitting ? "Creating account..." : "Create account"}
            </button>
        </form>

        <p className="mt-7 text-center text-sm text-muted">
            Already have an account?{" "}
            <Link
                href="/sign-in"
                className="font-medium text-accent transition-colors hover:text-[#b09cff]"
            >
             Sign in
            </Link>
        </p>
    </section>
  );
}

export default SignUpForm;
