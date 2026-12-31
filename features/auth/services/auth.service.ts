import { createClient } from "@/lib/supabase/client";
import type { EmailVerify, LoginFormData, SignupFormData } from "@/features/auth/types/auth.type";
const supabase = createClient();
export async function login(credentials: LoginFormData) {

    const { data, error } = await supabase.auth.signInWithPassword({
        email: credentials.email,
        password: credentials.password,
    });

    if (error) {
        throw new Error(error.message);
    }

    return data;
}

export async function signUp(credentials: SignupFormData) {


    const { data, error } = await supabase.auth.signUp({
        email: credentials.email,
        password: credentials.password,

    });

    if (error) {
        throw new Error(error.message);
    }

    return data;
}

export const verifyEmail = async (otp: EmailVerify, email: string) => {
    const { data, error } = await supabase.auth.verifyOtp({
        type: "signup",
        token: otp,
        email

    })
    return { data, error }
}