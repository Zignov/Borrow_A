import { Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { tools } from '../../data/tools';

export default function ToolPage() {
    const { id } = useLocalSearchParams();
    const tool = tools.find((t) => t.id === id);

    if (!tool) {
        return <Text>Tega orodja ni.</Text>;
    }

    return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
            <Stack.Screen options={{ title: tool.title, headerBackButtonDisplayMode: 'minimal' }} />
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
});
