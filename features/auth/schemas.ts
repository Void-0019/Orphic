import { z } from "zod";

// Shared password validation
const passwordSchema = z
    .string()
    .min(1, "Password is required")
    .min(8, "Password must be at least 8 characters")
    .max(128, "Password cannot exceed 128 characters");

// Sign-up validation
export const signUpSchema = z
    .object({
        name: z
            .string()
            .trim()
            .min(1,"Full name is required"),

        email: z
            .string()
            .trim()
            .min(1, "Email address is required")
            .pipe(z.email("Please enter a valid email address")),

        password: passwordSchema,

        confirmPassword: z
            .string()
            .min(1, "Please confirm your password"),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords do not match",
        path: ["confirmPassword"],
    });

// Sign-in validation
export const signInSchema = z.object({
    email: z
        .string()
        .trim()
        .min(1, "Email address is required")
        .pipe(z.email("Please enter a valid email address")),

        password: passwordSchema,
});

// Infer Typescript types directly from schemas
export type SignUpFormValues = z.infer<typeof signUpSchema>;

export type SignInFormValues = z.infer<typeof signInSchema>;