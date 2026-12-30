import { router } from 'expo-router';
import { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { addTool } from '../data/tools';

export default function AddTool() {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [area, setArea] = useState('');
    const [price, setPrice] = useState('');
    const [message, setMessage] = useState('');
    const [saving, setSaving] = useState(false);

    async function save() {
        if (!title || !description || !area || !Number(price)) {
            setMessage('Izpolni vsa polja.');
            return;
        }

        setSaving(true);
        setMessage('');
        try {
            await addTool({ title, description, area, price_per_day: Number(price) });
            router.back();
        } catch {
            setMessage('Ni uspelo. Preveri povezavo.');
        }
        setSaving(false);
    }

    return (
        <View style={styles.screen}>
            <TextInput
                style={styles.input}
                placeholder="Ime orodja"
                value={title}
                onChangeText={setTitle}
            />
            <TextInput
                style={styles.input}
                placeholder="Opis"
                value={description}
                onChangeText={setDescription}
            />
            <TextInput
                style={styles.input}
                placeholder="Kraj"
                value={area}
                onChangeText={setArea}
            />
            <TextInput
                style={styles.input}
                placeholder="Cena na dan (€)"
                value={price}
                onChangeText={setPrice}
                keyboardType="number-pad"
            />
            <Button title="Shrani" onPress={save} disabled={saving} />
            <Text>{message}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, padding: 16, gap: 12, backgroundColor: '#F2F2F7' },
    input: { backgroundColor: 'white', borderRadius: 12, padding: 16, fontSize: 17 },
});
