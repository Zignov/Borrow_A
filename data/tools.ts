import { supabase } from '../lib/supabase';
import { File } from 'expo-file-system';

export type Tool = {
    id: string;
    title: string;
    description: string;
    area: string;
    price_per_day: number;
    photo: string | null;
    latitude: number | null;
    longitude: number | null;
    owner_id: string | null;
    profiles?: { username: string } | null;
};

export async function getTools(): Promise<Tool[]> {
    const { data, error } = await supabase.from('tools').select().order('title');
    if (error) throw error;
    return data;
}

export async function getTool(id: string): Promise<Tool> {
    const { data, error } = await supabase
        .from('tools')
        .select('*, profiles(username)')
        .eq('id', id)
        .single();
    if (error) throw error;
    return data;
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

async function uploadPhoto(uri: string) {
    const path = `${Date.now()}.jpg`;
    const file = await new File(uri).arrayBuffer();
    const { error } = await supabase.storage
        .from('photos')
        .upload(path, file, { contentType: 'image/jpeg' });
    if (error) throw error;
    return path;
}

export function photoUrl(path: string) {
    return supabase.storage.from('photos').getPublicUrl(path).data.publicUrl;
}

async function removePhoto(path: string) {
    await supabase.storage.from('photos').remove([path]);
}

type Fields = Pick<
    Tool,
    'title' | 'description' | 'area' | 'price_per_day' | 'latitude' | 'longitude'
>;

// adds a new tool, or changes the old one when it is given
export async function saveTool(fields: Fields, newPhoto?: string, old?: Tool) {
    const uploaded = newPhoto ? await uploadPhoto(newPhoto) : null;
    const row = { ...fields, photo: uploaded ?? old?.photo ?? null };
    const { error } = old
        ? await supabase.from('tools').update(row).eq('id', old.id)
        : await supabase.from('tools').insert(row);

    if (error) {
        if (uploaded) await removePhoto(uploaded);
        throw error;
    }
    if (uploaded && old?.photo) await removePhoto(old.photo);
}

export async function deleteTool(tool: Tool) {
    const { error } = await supabase.from('tools').delete().eq('id', tool.id);
    if (error) throw error;
    if (tool.photo) await removePhoto(tool.photo);
}
