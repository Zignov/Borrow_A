import DateTimePicker from '@react-native-community/datetimepicker';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import Button from '../../components/button';
import { addBooking } from '../../data/bookings';

export default function Book() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const [start, setStart] = useState(new Date());
    const [end, setEnd] = useState(new Date());
    const [saving, setSaving] = useState(false);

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
        } catch {
            Alert.alert('Ni uspelo', 'Preveri povezavo.');
        }
        setSaving(false);
    }

    return (
        <View style={styles.screen}>
            <View style={styles.row}>
                <Text style={styles.label}>Od</Text>
                <DateTimePicker
                    value={start}
                    minimumDate={new Date()}
                    locale="sl-SI"
                    onValueChange={(event, date) => changeStart(date)}
                />
            </View>
            <View style={styles.row}>
                <Text style={styles.label}>Do</Text>
                <DateTimePicker
                    value={end}
                    minimumDate={start}
                    locale="sl-SI"
                    onValueChange={(event, date) => setEnd(date)}
                />
            </View>
            <Button title="Pošlji povpraševanje" onPress={send} disabled={saving} />
        </View>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, padding: 16, gap: 12, backgroundColor: '#F2F2F7' },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 16,
    },
    label: { fontSize: 17 },
});
