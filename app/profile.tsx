import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, TextInput } from 'react-native';
import Button from '../components/button';
import Form from '../components/form';
import { signOut } from '../data/auth';
import { getProfile, saveProfile } from '../data/profile';

export default function ProfilePage() {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [message, setMessage] = useState('');
    const [saving, setSaving] = useState(false);

    async function load() {
        try {
            const profile = await getProfile();
            setName(profile?.name ?? '');
            setPhone(profile?.phones?.phone ?? '');
        } catch {
            setMessage('Profila ni mogoče naložiti.');
        }
    }

    async function save() {
        if (!name.trim() || !phone.trim()) {
            setMessage('Izpolni vsa polja.');
            return;
        }

        setSaving(true);
        setMessage('');
        try {
            await saveProfile(name.trim(), phone.trim());
            router.back();
        } catch {
            setMessage('Ni uspelo. Preveri povezavo.');
        }
        setSaving(false);
    }

    async function handleSignOut() {
        try {
            await signOut();
        } catch {
            Alert.alert('Odjava ni uspela', 'Preveri povezavo.');
        }
    }

    useEffect(() => {
        load();
    }, []);

    return (
        <Form>
            <Text style={styles.hint}>
                Ime vidijo vsi prijavljeni. Telefon vidi druga oseba šele, ko je najem potrjen.
            </Text>
            <TextInput
                style={styles.input}
                placeholder="Ime in priimek"
                value={name}
                onChangeText={setName}
                autoComplete="name"
            />
            <TextInput
                style={styles.input}
                placeholder="Telefon"
                value={phone}
                onChangeText={setPhone}
                autoComplete="tel"
                keyboardType="phone-pad"
            />
            {message ? <Text>{message}</Text> : null}
            <Button title="Shrani" onPress={save} disabled={saving} />
            <Button title="Odjava" color="#6C6C70" onPress={handleSignOut} />
        </Form>
    );
}

const styles = StyleSheet.create({
    hint: { fontSize: 15, color: '#6C6C70' },
    input: { backgroundColor: 'white', borderRadius: 12, padding: 16, fontSize: 17 },
});
