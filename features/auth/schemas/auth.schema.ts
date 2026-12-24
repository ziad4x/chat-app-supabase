import z from "zod";

const signUpSchema = z.object({
    username: z.string()
        .trim()
        .min(3, "Username must be at least 3 characters"),

    email: z.string()
        .trim()
        .email("Invalid email address"),

    password: z.string()
        .min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
})

const loginSchema = z.object({
    email: z.string()
        .trim()
        .email("Please enter a valid email address"),

    password: z.string()
        .min(1, "Password is required"),
})

export {
    signUpSchema,
    loginSchema,
}