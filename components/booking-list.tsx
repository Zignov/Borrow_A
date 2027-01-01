import { useState } from 'react';
import { Alert, FlatList, Linking, StyleSheet, Text, View } from 'react-native';
import Button from './button';
import { Booking, answerRequest, cancelRequest } from '../data/bookings';
import { showDay } from '../lib/days';
import { useLoad } from '../lib/use-load';

const statusText = {
    requested: 'Čaka na odgovor',
    accepted: 'Potrjeno',
    declined: 'Zavrnjeno',
};

const statusColor = {
    requested: '#B25000',
    accepted: '#1E7B34',
    declined: '#6C6C70',
};

function call(phone: string) {
    Linking.openURL(`tel:${phone.replace(/\s/g, '')}`).catch(() =>
        Alert.alert('Klic ni uspel', phone),
    );
}

type Props = {
    title?: string;
    getBookings: () => Promise<Booking[]>;
    isOwner?: boolean;
};

export default function BookingList({ title, getBookings, isOwner }: Props) {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('Nalagam...');

    async function load() {
        try {
            const result = await getBookings();
            setBookings(result);
            setMessage(result.length === 0 ? 'Ni še rezervacij.' : '');
        } catch {
            setMessage('Ni povezave. Povleci navzdol za nov poskus.');
        }
        setLoading(false);
    }

    function refresh() {
        setLoading(true);
        load();
    }

    async function answer(id: string, status: 'accepted' | 'declined', note?: string) {
        try {
            await answerRequest(id, status, note);
            load();
        } catch (error) {
            const taken = (error as { code?: string }).code === '23P01';
            Alert.alert(
                'Ni uspelo',
                taken ? 'Orodje je za te dni že oddano.' : 'Preveri povezavo.',
            );
        }
    }

    function accept(id: string) {
        Alert.prompt('Potrdi najem', 'Kje in kdaj je prevzem?', [
            { text: 'Prekliči', style: 'cancel' },
            { text: 'Potrdi', onPress: (note?: string) => answer(id, 'accepted', note) },
        ]);
    }

    async function cancel(id: string) {
        try {
            await cancelRequest(id);
            load();
        } catch {
            Alert.alert('Ni uspelo', 'Preveri povezavo.');
        }
    }

    function confirmCancel(id: string) {
        Alert.alert('Prekličem povpraševanje?', undefined, [
            { text: 'Ne', style: 'cancel' },
            { text: 'Prekliči', style: 'destructive', onPress: () => cancel(id) },
        ]);
    }

    useLoad(load);

    return (
        <FlatList
            data={bookings}
            keyExtractor={(booking) => booking.id}
            contentInsetAdjustmentBehavior="automatic"
            style={styles.screen}
            contentContainerStyle={styles.list}
            refreshing={loading}
            onRefresh={refresh}
            ListHeaderComponent={
                <View style={styles.header}>
                    {title ? <Text style={styles.heading}>{title}</Text> : null}
                    {message ? <Text style={styles.text}>{message}</Text> : null}
                </View>
            }
            renderItem={({ item }) => {
                const person = isOwner ? item.profiles : item.tools.profiles;
                const phone = person.phones?.phone;
                return (
                    <View style={styles.card}>
                        <Text style={styles.title}>{item.tools.title}</Text>
                        <Text style={styles.days}>
                            {showDay(item.start_date)} – {showDay(item.end_date)}
                        </Text>
                        <Text style={[styles.status, { color: statusColor[item.status] }]}>
                            {statusText[item.status]}
                        </Text>
                        <Text style={styles.days}>
                            {isOwner ? 'Najemnik' : 'Lastnik'}: {person.username}
                        </Text>
                        {item.pickup_note ? (
                            <Text style={styles.text}>{item.pickup_note}</Text>
                        ) : null}
                        {item.status === 'accepted' && phone ? (
                            <View style={styles.buttons}>
                                <Button
                                    title={`Pokliči ${phone}`}
                                    style={styles.button}
                                    onPress={() => call(phone)}
                                />
                            </View>
                        ) : null}
                        {isOwner && item.status === 'requested' ? (
                            <View style={styles.buttons}>
                                <Button
                                    title="Potrdi"
                                    style={styles.button}
                                    onPress={() => accept(item.id)}
                                />
                                <Button
                                    title="Zavrni"
                                    color="red"
                                    style={styles.button}
                                    onPress={() => answer(item.id, 'declined')}
                                />
                            </View>
                        ) : null}
                        {!isOwner && item.status === 'requested' ? (
                            <View style={styles.buttons}>
                                <Button
                                    title="Prekliči"
                                    color="red"
                                    style={styles.button}
                                    onPress={() => confirmCancel(item.id)}
                                />
                            </View>
                        ) : null}
                    </View>
                );
            }}
        />
    );
}

const styles = StyleSheet.create({
    screen: { backgroundColor: '#F2F2F7' },
    list: { padding: 16, gap: 12 },
    header: { gap: 12 },
    heading: { fontSize: 34, fontWeight: '700' },
    text: { fontSize: 17 },
    card: { backgroundColor: 'white', borderRadius: 16, padding: 16, gap: 4 },
    title: { fontSize: 20, fontWeight: '700' },
    days: { fontSize: 15, color: '#6C6C70' },
    status: { fontSize: 17, fontWeight: '600' },
    buttons: { flexDirection: 'row', gap: 12, marginTop: 8 },
    button: { flex: 1 },
});
