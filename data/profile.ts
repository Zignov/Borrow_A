import { supabase } from '../lib/supabase';
import { getMyId } from './auth';

export type Profile = { username: string; phones: { phone: string } | null };

export async function getProfile() {
    const { data, error } = await supabase
        .from('profiles')
        .select('username, phones(phone)')
        .eq('id', await getMyId())
        .maybeSingle<Profile>();
    if (error) throw error;
    return data;
}

export async function saveProfile(username: string, phone: string) {
    const id = await getMyId();
    const { error } = await supabase.from('profiles').upsert({ id, username });
    if (error) throw error;
    const { error: phoneError } = await supabase.from('phones').upsert({ id, phone });
    if (phoneError) throw phoneError;
}

// the database refuses tools and bookings from people without a profile
export function isProfileMissing(error: unknown) {
    return (error as { code?: string }).code === '23503';
}

export function isUsernameTaken(error: unknown) {
    return (error as { code?: string }).code === '23505';
}

export function isUsernameValid(username: string) {
    return /^\S{3,20}$/.test(username);
}
