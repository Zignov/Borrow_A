import { FlatList, Text, View, StyleSheet, Pressable } from 'react-native';
import { tools } from '../../data/tools';
import { router } from 'expo-router';
import { supabase } from '../../lib/supabase';

supabase
    .from('tools')
    .select()
    .then(({ data, error }) => console.log(data, error));

export default function Explore() {
    return (
        <FlatList
            data={tools}
            keyExtractor={(tool) => tool.id}
            contentInsetAdjustmentBehavior="automatic"
            style={styles.screen}
            contentContainerStyle={styles.list}
            renderItem={({ item }) => (
                <Pressable style={styles.card} onPress={() => router.push(`/tool/${item.id}`)}>
                    <Text style={styles.title}>{item.title}</Text>
                    <Text style={styles.area}>{item.area}</Text>
                    <Text style={styles.price}>{item.pricePerDay}€ na dan</Text>
                </Pressable>
            )}
        />
    );
}

const styles = StyleSheet.create({
    screen: { backgroundColor: '#F2F2F7' },
    list: { padding: 16, gap: 12 },
    card: { backgroundColor: 'white', borderRadius: 16, padding: 16, gap: 4 },
    title: { fontSize: 20, fontWeight: '700' },
    area: { fontSize: 15, color: '#6C6C70' },
    price: { fontSize: 17, fontWeight: '600', color: '#2F6BFF' },
});
