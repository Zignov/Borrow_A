import { supabase } from '../lib/supabase';

function toDay(date: Date) {
    return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

export async function addBooking(tool_id: string, start: Date, end: Date) {
    const { error } = await supabase
        .from('bookings')
        .insert({ tool_id: tool_id, start_date: toDay(start), end_date: toDay(end) });
    if (error) throw error;
}
