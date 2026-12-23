export type Tool = {
    id: string;
    title: string;
    description: string;
    area: string;
    pricePerDay: number;
};

export const tools: Tool[] = [
    {
        id: '1',
        title: 'Vrtalnik Bosch',
        description: 'Akumulatorski, z dvema baterijama.',
        area: 'Šiška',
        pricePerDay: 8,
    },
    {
        id: '2',
        title: 'Lestev 3 m',
        description: 'Aluminijasta, zložljiva.',
        area: 'Bežigrad',
        pricePerDay: 5,
    },
    {
        id: '3',
        title: 'Macola',
        description: 'Tezka...',
        area: 'Cerklje',
        pricePerDay: 3,
    },
];
