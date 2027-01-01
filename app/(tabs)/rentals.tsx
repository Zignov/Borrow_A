import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { Booking, getMyBookings } from '../../data/bookings';

const statusText = {
    requested: 'Čaka na odgovor',
    accepted: 'Potrjeno',
    declined: 'Zavrnjeno',
};

function showDay(day: string) {
    return new Date(day).toLocaleDateString('sl-SI');
}

export default function Rentals() {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');

    async function load() {
        try {
            const result = await getMyBookings();
            setBookings(result);
            setMessage(result.length === 0 ? 'Nimaš še najemov.' : '');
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
            data={bookings}
            keyExtractor={(booking) => booking.id}
            contentInsetAdjustmentBehavior="automatic"
            style={styles.screen}
            contentContainerStyle={styles.list}
            refreshing={loading}
            onRefresh={refresh}
            ListHeaderComponent={message ? <Text>{message}</Text> : undefined}
            renderItem={({ item }) => (
                <View style={styles.card}>
                    <Text style={styles.title}>{item.tools.title}</Text>
                    <Text style={styles.days}>
                        {showDay(item.start_date)} – {showDay(item.end_date)}
                    </Text>
                    <Text style={styles.status}>{statusText[item.status]}</Text>
                    {item.pickup_note ? <Text>{item.pickup_note}</Text> : null}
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
    days: { fontSize: 15, color: '#6C6C70' },
    status: { fontSize: 17, fontWeight: '600', color: '#2F6BFF' },
});
