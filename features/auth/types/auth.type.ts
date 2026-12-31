import z from "zod";
import {
    emailVerifySchema,
    loginSchema,
    otpFormSchema,
    signUpSchema,
} from "../schemas/auth.schema";

export type SignupFormData = z.infer<typeof signUpSchema>
export type LoginFormData = z.infer<typeof loginSchema>
export type EmailVerify = z.infer<typeof emailVerifySchema>
export type OtpFormData = z.infer<typeof otpFormSchema>