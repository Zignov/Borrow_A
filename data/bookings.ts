import { toDay } from '../lib/days';
import { supabase } from '../lib/supabase';
import { getMyId } from './auth';
import { Profile } from './profile';

const columns =
    '*, tools(title, profiles(username, phones(phone))), profiles(username, phones(phone))';

export type Booking = {
    id: string;
    start_date: string;
    end_date: string;
    status: 'requested' | 'accepted' | 'declined';
    pickup_note: string | null;
    tools: { title: string; profiles: Profile };
    profiles: Profile;
};

export async function addBooking(tool_id: string, start: Date, end: Date) {
    const { error } = await supabase
        .from('bookings')
        .insert({ tool_id: tool_id, start_date: toDay(start), end_date: toDay(end) });
    if (error) throw error;
}

export type Days = Pick<Booking, 'start_date' | 'end_date'>;

export async function getTakenDays(tool: string): Promise<Days[]> {
    const { data, error } = await supabase.rpc('taken_days', { tool });
    if (error) throw error;
    return data;
}

export async function getMyBookings(): Promise<Booking[]> {
    const myId = await getMyId();
    const { data, error } = await supabase
        .from('bookings')
        .select(columns)
        .eq('borrower_id', myId!)
        .order('start_date', { ascending: false });
    if (error) throw error;
    return data;
}

export async function getRequests(): Promise<Booking[]> {
    const myId = await getMyId();
    const { data, error } = await supabase
        .from('bookings')
        .select(columns)
        .neq('borrower_id', myId!)
        .order('start_date', { ascending: false });
    if (error) throw error;
    return data;
}

export async function answerRequest(id: string, status: 'accepted' | 'declined', note?: string) {
    const { error } = await supabase
        .from('bookings')
        .update({ status, pickup_note: note })
        .eq('id', id);
    if (error) throw error;
}

export async function cancelRequest(id: string) {
    const { error } = await supabase.from('bookings').delete().eq('id', id);
    if (error) throw error;
}
