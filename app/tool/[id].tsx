import { useState } from 'react';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { Alert, Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import Button from '../../components/button';
import Footer from '../../components/footer';
import { getMyId } from '../../data/auth';
import { deleteTool, getTool, photoUrl, Tool } from '../../data/tools';
import { useLoad } from '../../lib/use-load';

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

    useLoad(load);

    if (!tool) {
        return <Text>{message}</Text>;
    }

    return (
        <View style={styles.screen}>
            <Stack.Screen options={{ title: tool.title, headerBackButtonDisplayMode: 'minimal' }} />
            <ScrollView contentContainerStyle={styles.content}>
                {tool.photo ? (
                    <Image source={{ uri: photoUrl(tool.photo) }} style={styles.photo} />
                ) : null}
                <Text style={styles.area}>{tool.area}</Text>
                <Text style={styles.price}>{tool.price_per_day} € na dan</Text>
                {tool.profiles ? (
                    <Text style={styles.area}>Lastnik: {tool.profiles.name}</Text>
                ) : null}
                <Text style={styles.description}>{tool.description}</Text>
            </ScrollView>
            {mine ? (
                <Footer>
                    <Button
                        title="Izbriši"
                        color="red"
                        style={styles.button}
                        onPress={confirmRemove}
                    />
                    <Button
                        title="Uredi"
                        style={styles.button}
                        onPress={() => router.push(`/edit/${id}`)}
                    />
                </Footer>
            ) : null}
            {!mine && tool.owner_id ? (
                <Footer>
                    <Button
                        title="Rezerviraj"
                        style={styles.button}
                        onPress={() => router.push(`/book/${id}`)}
                    />
                </Footer>
            ) : null}
        </View>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: '#F2F2F7' },
    button: { flex: 1 },
    content: { padding: 16, gap: 8 },
    area: { fontSize: 17, color: '#6C6C70' },
    price: { fontSize: 20, fontWeight: '600', color: '#2F6BFF' },
    description: { fontSize: 17 },
    photo: { height: 240, borderRadius: 12 },
});
