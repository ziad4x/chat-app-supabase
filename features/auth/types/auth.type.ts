import z from "zod";
import { loginSchema, signUpSchema } from "../schemas/auth.schema";

export type SignupFormData = z.infer<typeof signUpSchema>
export type LoginFormData = z.infer<typeof loginSchema>