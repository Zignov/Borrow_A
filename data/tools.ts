import { supabase } from '../lib/supabase';
export type Tool = {
    id: string;
    title: string;
    description: string;
    area: string;
    price_per_day: number;
};

export async function getTools(): Promise<Tool[]> {
    const { data, error } = await supabase.from('tools').select().order('title');
    if (error) throw error;
    return data;
}

export async function getTool(id: string): Promise<Tool> {
    const { data, error } = await supabase.from('tools').select().eq('id', id).single();
    if (error) throw error;
    return data;
}

export async function addTool(tool: Omit<Tool, 'id'>) {
    const { error } = await supabase.from('tools').insert(tool);
    if (error) throw error;
}

export async function getMyTools(): Promise<Tool[]> {
    const { data: auth } = await supabase.auth.getSession();
    const { data, error } = await supabase
        .from('tools')
        .select()
        .eq('owner_id', auth.session!.user.id)
        .order('title');
    if (error) throw error;
    return data;
}
