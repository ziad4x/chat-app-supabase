import { createClient } from "@/lib/supabase/client";
import type { LoginFormData, SignupFormData } from "@/features/auth/types/auth.type";

export async function login(credentials: LoginFormData) {
    const supabase = createClient();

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
    const supabase = createClient();

    const { data, error } = await supabase.auth.signUp({
        email: credentials.email,
        password: credentials.password,

    });

    if (error) {
        throw new Error(error.message);
    }

    return data;
}
