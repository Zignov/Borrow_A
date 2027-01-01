import { supabase } from '../lib/supabase';

export async function signUp(email: string, password: string) {
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) throw error;
}

export async function signIn(email: string, password: string) {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
}

export async function signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
}

export async function getMyId() {
    const { data } = await supabase.auth.getSession();
    return data.session?.user.id;
}

export function authErrorText(error: unknown) {
    const { name, code } = error as { name?: string; code?: string };
    if (name === 'AuthRetryableFetchError') return 'Ni povezave.';
    if (code === 'user_already_exists') return 'Ta e-naslov že ima račun.';
    if (code === 'weak_password') return 'Geslo je prekratko.';
    return 'Ni uspelo. Preveri e-naslov in geslo.';
}
