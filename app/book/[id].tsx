import DateTimePicker from '@react-native-community/datetimepicker';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import Button from '../../components/button';
import Form from '../../components/form';
import { addBooking, Days, getTakenDays } from '../../data/bookings';
import { isProfileMissing } from '../../data/profile';
import { getTool, Tool } from '../../data/tools';
import { countDays, showDay, toDay } from '../../lib/days';

export default function Book() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const [start, setStart] = useState(new Date());
    const [end, setEnd] = useState(new Date());
    const [saving, setSaving] = useState(false);
    const [tool, setTool] = useState<Tool>();
    const [taken, setTaken] = useState<Days[]>([]);
    const days = countDays(start, end);
    const overlaps = taken.some(
        (days) => days.start_date <= toDay(end) && days.end_date >= toDay(start),
    );

    useEffect(() => {
        // without these only the title, the price and the taken days are missing
        getTool(id)
            .then(setTool)
            .catch(() => {});
        getTakenDays(id)
            .then(setTaken)
            .catch(() => {});
    }, []);

    function changeStart(date: Date) {
        setStart(date);
        if (date > end) setEnd(date);
    }

    async function send() {
        setSaving(true);
        try {
            await addBooking(id, start, end);
            Alert.alert('Povpraševanje je poslano');
            router.back();
        } catch (error) {
            if (isProfileMissing(error)) {
                Alert.alert('Najprej izpolni profil');
                router.push('/profile');
            } else {
                Alert.alert('Ni uspelo', 'Preveri povezavo.');
            }
        }
        setSaving(false);
    }

    return (
        <Form>
            <Text style={styles.title}>{tool?.title}</Text>
            {taken.map((days) => (
                <Text key={days.start_date} style={styles.label}>
                    Zasedeno: {showDay(days.start_date)} – {showDay(days.end_date)}
                </Text>
            ))}
            <View style={styles.row}>
                <Text style={styles.label}>Od</Text>
                <DateTimePicker
                    value={start}
                    minimumDate={new Date()}
                    locale="sl-SI"
                    themeVariant="light"
                    onValueChange={(event, date) => changeStart(date)}
                />
            </View>
            <View style={styles.row}>
                <Text style={styles.label}>Do</Text>
                <DateTimePicker
                    value={end}
                    minimumDate={start}
                    locale="sl-SI"
                    themeVariant="light"
                    onValueChange={(event, date) => setEnd(date)}
                />
            </View>
            <Text style={styles.label}>Število dni: {days}</Text>
            {tool ? <Text style={styles.price}>Skupaj: {days * tool.price_per_day} €</Text> : null}
            {overlaps ? <Text style={styles.taken}>Orodje je za te dni že oddano.</Text> : null}
            <Button title="Pošlji povpraševanje" onPress={send} disabled={saving || overlaps} />
        </Form>
    );
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 16,
    },
    title: { fontSize: 28, fontWeight: '700' },
    label: { fontSize: 17 },
    taken: { fontSize: 17, color: '#C00000' },
    price: { fontSize: 20, fontWeight: '600', color: '#2F6BFF' },
});
