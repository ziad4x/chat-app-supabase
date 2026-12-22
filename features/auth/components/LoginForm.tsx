"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import {
    AlertCircle,
    ArrowRight,
    Eye,
    EyeOff,
    Loader2,
    Lock,
    Mail,
} from "lucide-react";

import { ParloLogoMark } from "@/components/layout/ParloLogoMark";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { loginSchema } from "@/features/auth/schemas/auth.schema";
import type { LoginFormData } from "@/features/auth/types/auth.type";
import { createClient } from "@/lib/supabase/client";

const LoginForm = () => {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    const [authError, setAuthError] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        setError,
        clearErrors,
        formState: { errors, isSubmitting },
    } = useForm<LoginFormData>({
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const onSubmit = async (values: LoginFormData) => {
        setAuthError(null);
        clearErrors();

        const parsed = loginSchema.safeParse(values);
        if (!parsed.success) {
            const fieldErrors = parsed.error.flatten().fieldErrors;
            if (fieldErrors.email?.[0]) {
                setError("email", { type: "manual", message: fieldErrors.email[0] });
            }
            if (fieldErrors.password?.[0]) {
                setError("password", {
                    type: "manual",
                    message: fieldErrors.password[0],
                });
            }
            return;
        }

        try {
            const supabase = createClient();
            const { error } = await supabase.auth.signInWithPassword({
                email: parsed.data.email,
                password: parsed.data.password,
            });

            if (error) {
                setAuthError(error.message);
                return;
            }

            router.push("/");
            router.refresh();
        } catch {
            setAuthError("Something went wrong. Please try again.");
        }
    };

    return (
        <section
            aria-labelledby="login-heading"
            className="flex w-full items-center justify-center"
        >
            <div className="relative w-full max-w-[330px] overflow-hidden rounded-2xl border border-border/80 bg-foreground/90 p-7 drop-shadow-[0_10px_10px_var(--primary)] backdrop-blur-xl sm:p-8 dark:border-border/70 dark:bg-card/80">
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
                            id="login-heading"
                            className="font-heading text-3xl leading-tight tracking-tight text-foreground"
                        >
                            Welcome back
                        </h1>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                            Sign in to pick up your conversations.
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

                    {/* Email */}
                    <div className="flex flex-col gap-1.5">
                        <label
                            htmlFor="login-email"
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
                                id="login-email"
                                type="email"
                                inputMode="email"
                                autoComplete="email"
                                placeholder="you@example.com"
                                aria-invalid={Boolean(errors.email)}
                                aria-describedby={
                                    errors.email ? "login-email-error" : undefined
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
                                id="login-email-error"
                                className="text-xs font-medium text-destructive"
                            >
                                {errors.email.message}
                            </p>
                        )}
                    </div>

                    {/* Password */}
                    <div className="flex flex-col gap-1.5">
                        <label
                            htmlFor="login-password"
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
                                id="login-password"
                                type={showPassword ? "text" : "password"}
                                autoComplete="current-password"
                                placeholder="Enter your password"
                                aria-invalid={Boolean(errors.password)}
                                aria-describedby={
                                    errors.password
                                        ? "login-password-error"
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
                                id="login-password-error"
                                className="text-xs font-medium text-destructive"
                            >
                                {errors.password.message}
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
                                <span>Signing in...</span>
                            </>
                        ) : (
                            <>
                                <span>Sign in</span>
                                <ArrowRight className="size-4" />
                            </>
                        )}
                    </Button>
                </form>

                <Separator className="my-6" />

                <p className="text-center text-sm text-muted-foreground">
                    New to Parlo?{" "}
                    <Link
                        href="/sign-up"
                        prefetch={false}
                        className="font-medium text-primary underline-offset-4 transition-colors outline-none hover:underline focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-ring"
                    >
                        Create an account
                    </Link>
                </p>
            </div>
        </section>
    );
};

export default LoginForm;
