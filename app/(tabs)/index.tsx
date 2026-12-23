import { FlatList, Text, View, StyleSheet } from 'react-native';
import { tools } from '../../data/tools';

export default function Explore() {
    return (
        <FlatList
            data={tools}
            keyExtractor={(tool) => tool.id}
            contentInsetAdjustmentBehavior="automatic"
            style={styles.screen}
            contentContainerStyle={styles.list}
            renderItem={({ item }) => (
                <View style={styles.card}>
                    <Text style={styles.title}>{item.title}</Text>
                    <Text style={styles.area}>{item.area}</Text>
                    <Text style={styles.price}>{item.pricePerDay}€ na dan</Text>
                </View>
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
