"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import {
    AlertCircle,
    ArrowRight,
    CheckCircle2,
    Eye,
    EyeOff,
    Loader2,
    Lock,
    Mail,
    User,
} from "lucide-react";

import { ParloLogoMark } from "@/components/layout/ParloLogoMark";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { signUpSchema } from "@/features/auth/schemas/auth.schema";
import { signUp } from "@/features/auth/services/auth.service";
import type { SignupFormData } from "@/features/auth/types/auth.type";
import useAuthStore from "../store/auth.store";

const SignUpForm = () => {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [authError, setAuthError] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);
    const { setEmail } = useAuthStore();
    const {
        register,
        handleSubmit,
        setError,
        clearErrors,
        formState: { errors, isSubmitting },
    } = useForm<SignupFormData>({
        defaultValues: {
            username: "",
            email: "",
            password: "",
            confirmPassword: "",
        },
    });

    const onSubmit = async (values: SignupFormData) => {
        setAuthError(null);
        setSuccessMessage(null);
        clearErrors();

        const parsed = signUpSchema.safeParse(values);
        if (!parsed.success) {
            const fieldErrors = parsed.error.flatten().fieldErrors;
            if (fieldErrors.username?.[0]) {
                setError("username", {
                    type: "manual",
                    message: fieldErrors.username[0],
                });
            }
            if (fieldErrors.email?.[0]) {
                setError("email", { type: "manual", message: fieldErrors.email[0] });
            }
            if (fieldErrors.password?.[0]) {
                setError("password", {
                    type: "manual",
                    message: fieldErrors.password[0],
                });
            }
            if (fieldErrors.confirmPassword?.[0]) {
                setError("confirmPassword", {
                    type: "manual",
                    message: fieldErrors.confirmPassword[0],
                });
            }
            return;
        }

        try {
            const data = await signUp(parsed.data);

            // if (data.session) {

            //     router.refresh();
            //     return;
            // }
            setEmail(values.email)
            setSuccessMessage(
                "Account created! Check your email to confirm your address, then sign in."
            );
            router.push("/email-verify")
        } catch (error) {
            setAuthError(
                error instanceof Error
                    ? error.message
                    : "Something went wrong. Please try again."
            );
        }
    };

    return (
        <section
            aria-labelledby="signup-heading"
            className="flex w-full items-center justify-center"
        >
            <div className="relative w-full max-w-[360px] overflow-hidden rounded-2xl border border-border/80 bg-foreground/90 p-7 drop-shadow-[0_10px_10px_var(--primary)] backdrop-blur-xl sm:p-8 dark:border-border/70 dark:bg-card/80">
                {/* Top specular edge sheen catching the AuthShell curtains */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/60 to-transparent"
                />

                {/* Header */}
                <div className="flex flex-col items-center gap-3 text-center">
                    <Link
                        href="/"
                        className="group inline-flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                        <ParloLogoMark />
                        <span className="font-heading text-2xl leading-none tracking-tight text-foreground">
                            Parlo
                        </span>
                    </Link>

                    <div className="space-y-1.5 pt-1">
                        <h1
                            id="signup-heading"
                            className="font-heading text-3xl leading-tight tracking-tight text-foreground"
                        >
                            Create your account
                        </h1>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                            Join Parlo and start chatting in seconds.
                        </p>
                    </div>
                </div>

                {/* Form */}
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    noValidate
                    className="mt-7 flex flex-col gap-4"
                >
                    {authError && (
                        <div
                            role="alert"
                            className="flex items-start gap-2.5 rounded-lg border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-sm text-destructive"
                        >
                            <AlertCircle className="mt-0.5 size-4 shrink-0" />
                            <span>{authError}</span>
                        </div>
                    )}

                    {successMessage && (
                        <div
                            role="status"
                            className="flex items-start gap-2.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-sm text-emerald-600 dark:text-emerald-400"
                        >
                            <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
                            <span>{successMessage}</span>
                        </div>
                    )}

                    {/* Username */}
                    <div className="flex flex-col gap-1.5">
                        <label
                            htmlFor="signup-username"
                            className="text-sm font-medium text-foreground"
                        >
                            Username
                        </label>
                        <div className="relative">
                            <User
                                aria-hidden="true"
                                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                            />
                            <Input
                                id="signup-username"
                                type="text"
                                autoComplete="username"
                                placeholder="yourusername"
                                aria-invalid={Boolean(errors.username)}
                                aria-describedby={
                                    errors.username
                                        ? "signup-username-error"
                                        : undefined
                                }
                                disabled={isSubmitting}
                                className="h-10 bg-background/60 pl-9.5 dark:bg-background/40"
                                {...register("username", {
                                    onChange: () => {
                                        if (errors.username) clearErrors("username");
                                        if (authError) setAuthError(null);
                                    },
                                })}
                            />
                        </div>
                        {errors.username?.message && (
                            <p
                                id="signup-username-error"
                                className="text-xs font-medium text-destructive"
                            >
                                {errors.username.message}
                            </p>
                        )}
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-1.5">
                        <label
                            htmlFor="signup-email"
                            className="text-sm font-medium text-foreground"
                        >
                            Email
                        </label>
                        <div className="relative">
                            <Mail
                                aria-hidden="true"
                                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                            />
                            <Input
                                id="signup-email"
                                type="email"
                                inputMode="email"
                                autoComplete="email"
                                placeholder="you@example.com"
                                aria-invalid={Boolean(errors.email)}
                                aria-describedby={
                                    errors.email ? "signup-email-error" : undefined
                                }
                                disabled={isSubmitting}
                                className="h-10 bg-background/60 pl-9.5 dark:bg-background/40"
                                {...register("email", {
                                    onChange: () => {
                                        if (errors.email) clearErrors("email");
                                        if (authError) setAuthError(null);
                                    },
                                })}
                            />
                        </div>
                        {errors.email?.message && (
                            <p
                                id="signup-email-error"
                                className="text-xs font-medium text-destructive"
                            >
                                {errors.email.message}
                            </p>
                        )}
                    </div>

                    {/* Password */}
                    <div className="flex flex-col gap-1.5">
                        <label
                            htmlFor="signup-password"
                            className="text-sm font-medium text-foreground"
                        >
                            Password
                        </label>
                        <div className="relative">
                            <Lock
                                aria-hidden="true"
                                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                            />
                            <Input
                                id="signup-password"
                                type={showPassword ? "text" : "password"}
                                autoComplete="new-password"
                                placeholder="At least 8 characters"
                                aria-invalid={Boolean(errors.password)}
                                aria-describedby={
                                    errors.password
                                        ? "signup-password-error"
                                        : undefined
                                }
                                disabled={isSubmitting}
                                className="h-10 bg-background/60 pr-10 pl-9.5 dark:bg-background/40"
                                {...register("password", {
                                    onChange: () => {
                                        if (errors.password) clearErrors("password");
                                        if (authError) setAuthError(null);
                                    },
                                })}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword((prev) => !prev)}
                                aria-label={
                                    showPassword ? "Hide password" : "Show password"
                                }
                                aria-pressed={showPassword}
                                disabled={isSubmitting}
                                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                            >
                                {showPassword ? (
                                    <EyeOff className="size-4" />
                                ) : (
                                    <Eye className="size-4" />
                                )}
                            </button>
                        </div>
                        {errors.password?.message && (
                            <p
                                id="signup-password-error"
                                className="text-xs font-medium text-destructive"
                            >
                                {errors.password.message}
                            </p>
                        )}
                    </div>

                    {/* Confirm password */}
                    <div className="flex flex-col gap-1.5">
                        <label
                            htmlFor="signup-confirm-password"
                            className="text-sm font-medium text-foreground"
                        >
                            Confirm password
                        </label>
                        <div className="relative">
                            <Lock
                                aria-hidden="true"
                                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                            />
                            <Input
                                id="signup-confirm-password"
                                type={showConfirmPassword ? "text" : "password"}
                                autoComplete="new-password"
                                placeholder="Repeat your password"
                                aria-invalid={Boolean(errors.confirmPassword)}
                                aria-describedby={
                                    errors.confirmPassword
                                        ? "signup-confirm-password-error"
                                        : undefined
                                }
                                disabled={isSubmitting}
                                className="h-10 bg-background/60 pr-10 pl-9.5 dark:bg-background/40"
                                {...register("confirmPassword", {
                                    onChange: () => {
                                        if (errors.confirmPassword) {
                                            clearErrors("confirmPassword");
                                        }
                                        if (authError) setAuthError(null);
                                    },
                                })}
                            />
                            <button
                                type="button"
                                onClick={() =>
                                    setShowConfirmPassword((prev) => !prev)
                                }
                                aria-label={
                                    showConfirmPassword
                                        ? "Hide password"
                                        : "Show password"
                                }
                                aria-pressed={showConfirmPassword}
                                disabled={isSubmitting}
                                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                            >
                                {showConfirmPassword ? (
                                    <EyeOff className="size-4" />
                                ) : (
                                    <Eye className="size-4" />
                                )}
                            </button>
                        </div>
                        {errors.confirmPassword?.message && (
                            <p
                                id="signup-confirm-password-error"
                                className="text-xs font-medium text-destructive"
                            >
                                {errors.confirmPassword.message}
                            </p>
                        )}
                    </div>

                    {/* Submit */}
                    <Button
                        type="submit"
                        size="lg"
                        disabled={isSubmitting}
                        className="mt-2 h-10.5 w-full gap-2 text-sm font-medium shadow-xs"
                    >
                        {isSubmitting ? (
                            <>
                                <Loader2 className="size-4 animate-spin" />
                                <span>Creating account...</span>
                            </>
                        ) : (
                            <>
                                <span>Create account</span>
                                <ArrowRight className="size-4" />
                            </>
                        )}
                    </Button>
                </form>

                <Separator className="my-6" />

                <p className="text-center text-sm text-muted-foreground">
                    Already have an account?{" "}
                    <Link
                        href="/login"
                        prefetch={false}
                        className="font-medium text-primary underline-offset-4 transition-colors outline-none hover:underline focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-ring"
                    >
                        Sign in
                    </Link>
                </p>
            </div>
        </section>
    );
};

export default SignUpForm;
