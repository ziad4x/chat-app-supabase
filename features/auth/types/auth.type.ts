import z from "zod";
import { signUpSchema } from "../schemas/auth.schema";

export type SignupFormData = z.infer<typeof signUpSchema>