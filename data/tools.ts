import {supabase} from '../lib/supabase'
export type Tool = {
    id: string;
    title: string;
    description: string;
    area: string;
    price_per_day: number;
};

export const tools: Tool[] = [
    {
        id: '1',
        title: 'Vrtalnik Bosch',
        description: 'Akumulatorski, z dvema baterijama.',
        area: 'Šiška',
        price_per_day: 8,
    },
    {
        id: '2',
        title: 'Lestev 3 m',
        description: 'Aluminijasta, zložljiva.',
        area: 'Bežigrad',
        price_per_day: 5,
    },
    {
        id: '3',
        title: 'Macola',
        description: 'Tezka...',
        area: 'Cerklje',
        price_per_day: 3,
    },
];

export async function getTools(): Promise<Tool[]> {
    const {data,error} = await supabase.from('tools').select().order('title');
    if(error) throw error;
    return data;

}
