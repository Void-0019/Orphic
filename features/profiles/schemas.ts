import { username } from "better-auth/plugins";
import z from "zod";

// Username validation and normalization
export const usernameSchema = z
    .string()
    .min(3, "Username must be at least 3 characters")
    .max(24, "Username cannot exceed 24 characters")
    .regex(
        /^[a-zA-Z0-9_]+$/,
        "Username can only contain letters, numbers and underscores"
    )
    .transform((username) => username.toLowerCase());

// Bio validation and normalization
export const bioSchema = z
    .string()
    .max(160, "Bio cannot exceed 160 characters")
    .optional()
    .transform((bio) => bio?.trim() || null);

// Complete profile validation
export const profileSchema = z.object({
    username: usernameSchema,
    bio: bioSchema,
});

// Infer Typescript types
export type ProfileFormValues = z.infer<typeof profileSchema>;

export type ProfileFormInput = z.input<typeof profileSchema>;