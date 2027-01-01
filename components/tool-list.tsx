import { router, useFocusEffect } from 'expo-router';
import { ReactElement, useCallback, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, Image, View } from 'react-native';
import { Tool, photoUrl } from '../data/tools';

type Props = {
    title: string;
    getTools: () => Promise<Tool[]>;
    header?: ReactElement;
};

export default function ToolList({ title, getTools, header }: Props) {
    const [tools, setTools] = useState<Tool[]>([]);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('Nalagam...');

    async function load() {
        try {
            const result = await getTools();
            setTools(result);
            setMessage(result.length === 0 ? 'Ni še orodij.' : '');
        } catch {
            setMessage('Ni povezave. Povleci navzdol za nov poskus.');
        }
        setLoading(false);
    }

    function refresh() {
        setLoading(true);
        load();
    }

    useFocusEffect(
        useCallback(() => {
            load();
        }, []),
    );

    return (
        <FlatList
            data={tools}
            keyExtractor={(tool) => tool.id}
            contentInsetAdjustmentBehavior="automatic"
            style={styles.screen}
            contentContainerStyle={styles.list}
            refreshing={loading}
            onRefresh={refresh}
            ListHeaderComponent={
                <View style={styles.header}>
                    <Text style={styles.heading}>{title}</Text>
                    {header}
                    {message ? <Text>{message}</Text> : null}
                </View>
            }
            renderItem={({ item }) => (
                <Pressable style={styles.card} onPress={() => router.push(`/tool/${item.id}`)}>
                    {item.photo ? (
                        <Image source = {{ uri: photoUrl(item.photo)}} style={styles.photo} />
                    ) : null}
                    <Text style={styles.title}>{item.title}</Text>
                    <Text style={styles.area}>{item.area}</Text>
                    <Text style={styles.price}>{item.price_per_day}€ na dan</Text>
                </Pressable>
            )}
        />
    );
}

const styles = StyleSheet.create({
    screen: { backgroundColor: '#F2F2F7' },
    list: { padding: 16, gap: 12 },
    header: { gap: 12 },
    heading: { fontSize: 34, fontWeight: '700' },
    card: { backgroundColor: 'white', borderRadius: 16, padding: 16, gap: 4 },
    title: { fontSize: 20, fontWeight: '700' },
    area: { fontSize: 15, color: '#6C6C70' },
    price: { fontSize: 17, fontWeight: '600', color: '#2F6BFF' },
    photo: {height: 160, borderRadius: 12},
});
