import { useEffect, useState } from 'react';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { Alert, Image, ScrollView, StyleSheet, Text } from 'react-native';
import Button from '../../components/button';
import { getMyId } from '../../data/auth';
import { deleteTool, getTool, photoUrl, Tool } from '../../data/tools';

export default function ToolPage() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const [tool, setTool] = useState<Tool>();
    const [mine, setMine] = useState(false);
    const [message, setMessage] = useState('Nalagam...');

    async function load() {
        try {
            const result = await getTool(id);
            setMine(result.owner_id === (await getMyId()));
            setTool(result);
        } catch {
            setMessage('Orodja ni mogoče naložiti.');
        }
    }

    async function remove() {
        try {
            await deleteTool(tool!);
            router.back();
        } catch {
            Alert.alert('Brisanje ni uspelo', 'Preveri povezavo.');
        }
    }

    function confirmRemove() {
        Alert.alert('Izbrišem orodje?', 'Tega ne moreš razveljaviti.', [
            { text: 'Prekliči', style: 'cancel' },
            { text: 'Izbriši', style: 'destructive', onPress: remove },
        ]);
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
            <Text style={styles.price}>{tool.price_per_day}€ na dan</Text>
            <Text style={styles.description}>{tool.description}</Text>
            {mine ? <Button title="Izbriši orodje" color="red" onPress={confirmRemove} /> : null}
            {!mine && tool.owner_id ? (
                <Button title="Rezerviraj" onPress={() => router.push(`/book/${id}`)} />
            ) : null}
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
