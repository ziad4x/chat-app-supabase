"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { AlertCircle, ArrowRight, Loader2 } from "lucide-react";

import { ParloLogoMark } from "@/components/layout/ParloLogoMark";
import { Button } from "@/components/ui/button";
import {
    InputOTP,
    InputOTPGroup,
    InputOTPSeparator,
    InputOTPSlot,
} from "@/components/ui/input-otp";
import { Separator } from "@/components/ui/separator";
import { OTP_LENGTH, otpFormSchema } from "../schemas/auth.schema";
import { verifyEmail } from "../services/auth.service";
import useAuthStore from "../store/auth.store";
import type { OtpFormData } from "../types/auth.type";

const OtpFrom = () => {
    const router = useRouter();
    const [authError, setAuthError] = useState<string | null>(null);
    const { email } = useAuthStore();

    const {
        handleSubmit,
        control,
        setError,
        clearErrors,
        formState: { errors, isSubmitting },
    } = useForm<OtpFormData>({
        defaultValues: {
            otp: "",
        },
    });

    const onOtpSubmit = async (values: OtpFormData) => {
        setAuthError(null);
        clearErrors();

        const parsed = otpFormSchema.safeParse(values);
        if (!parsed.success) {
            const otpError = parsed.error.flatten().fieldErrors.otp?.[0];
            if (otpError) {
                setError("otp", { type: "manual", message: otpError });
            }
            return;
        }

        try {
            const { error, data } = await verifyEmail(parsed.data.otp, email);
            if (error) {
                setAuthError(error.message);
                return;
            }
            if (data) {
                router.push("/");
                router.refresh();
            }
        } catch (err: unknown) {
            setAuthError(
                err instanceof Error
                    ? err.message
                    : "Something went wrong. Please try again."
            );
        }
    };

    return (
        <section
            aria-labelledby="otp-heading"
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
                            id="otp-heading"
                            className="font-heading text-2xl leading-tight tracking-tight text-foreground"
                        >
                            Check your email
                        </h1>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                            We’ve sent a {OTP_LENGTH}-digit verification code to your inbox.
                        </p>
                    </div>
                </div>

                {/* Form */}
                <form
                    onSubmit={handleSubmit(onOtpSubmit)}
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

                    <div className="flex flex-col items-center gap-2">
                        <label htmlFor="otp-code" className="sr-only">
                            {OTP_LENGTH}-digit verification code
                        </label>
                        <Controller
                            name="otp"
                            control={control}
                            render={({ field }) => (
                                <InputOTP
                                    id="otp-code"
                                    maxLength={OTP_LENGTH}
                                    pattern={REGEXP_ONLY_DIGITS}
                                    autoComplete="one-time-code"
                                    aria-invalid={Boolean(errors.otp || authError)}
                                    aria-describedby={
                                        errors.otp ? "otp-error" : undefined
                                    }
                                    containerClassName="gap-2"
                                    value={field.value}
                                    onChange={(value) => {
                                        field.onChange(value);
                                        if (errors.otp) clearErrors("otp");
                                        if (authError) setAuthError(null);
                                    }}
                                    onBlur={field.onBlur}
                                    disabled={isSubmitting}
                                >
                                    <InputOTPGroup>
                                        <InputOTPSlot
                                            index={0}
                                            className="size-9 bg-background/60 text-foreground dark:bg-background/40"
                                        />
                                        <InputOTPSlot
                                            index={1}
                                            className="size-9 bg-background/60 text-foreground dark:bg-background/40"
                                        />
                                        <InputOTPSlot
                                            index={2}
                                            className="size-9 bg-background/60 text-foreground dark:bg-background/40"
                                        />
                                    </InputOTPGroup>
                                    <InputOTPSeparator className="text-muted-foreground" />
                                    <InputOTPGroup>
                                        <InputOTPSlot
                                            index={3}
                                            className="size-9 bg-background/60 text-foreground dark:bg-background/40"
                                        />
                                        <InputOTPSlot
                                            index={4}
                                            className="size-9 bg-background/60 text-foreground dark:bg-background/40"
                                        />
                                        <InputOTPSlot
                                            index={5}
                                            className="size-9 bg-background/60 text-foreground dark:bg-background/40"
                                        />
                                    </InputOTPGroup>
                                </InputOTP>
                            )}
                        />
                        {errors.otp?.message && (
                            <p
                                id="otp-error"
                                role="alert"
                                className="text-xs font-medium text-destructive"
                            >
                                {errors.otp.message}
                            </p>
                        )}
                    </div>

                    <Button
                        type="submit"
                        disabled={isSubmitting}
                        size="lg"
                        className="mt-2 h-10.5 w-full gap-2"
                    >
                        <span>{isSubmitting ? "Verifying..." : "Verify email"}</span>
                        {isSubmitting ? (
                            <Loader2 className="size-4 animate-spin" />
                        ) : (
                            <ArrowRight className="size-4" />
                        )}
                    </Button>
                </form>

                <Separator className="my-6" />

                <p className="text-center text-sm text-muted-foreground">
                    Back to{" "}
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

export default OtpFrom;
