import { useEffect, useState } from 'react';
import { Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, Image } from 'react-native';
import { getTool, Tool, photoUrl } from '../../data/tools';

export default function ToolPage() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const [tool, setTool] = useState<Tool>();
    const [message, setMessage] = useState('Nalagam...');

    async function load() {
        try {
            setTool(await getTool(id));
        } catch {
            setMessage('Orodja ni mogoče naložiti.');
        }
    }

    useEffect(() => {
        load();
    }, []);

    if (!tool) {
        return <Text>{message}</Text>;
    }

    return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
            <Stack.Screen options={{ title: tool.title, headerBackButtonDisplayMode: 'minimal' }} />
            {tool.photo ? (
                <Image source={{ uri: photoUrl(tool.photo) }} style={styles.photo} />
            ) : null}
            <Text style={styles.area}>{tool.area}</Text>
            <Text style={styles.price}>{tool.price_per_day}</Text>
            <Text style={styles.description}>{tool.description}</Text>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    screen: { backgroundColor: '#F2F2F7' },
    content: { padding: 16, gap: 8 },
    area: { fontSize: 17, color: '#6C6C70' },
    price: { fontSize: 20, fontWeight: '600', color: '#2F6BFF' },
    description: { fontSize: 17 },
    photo: { height: 240, borderRadius: 12 },
});
