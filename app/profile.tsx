import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text } from 'react-native';
import Button from '../components/button';
import Form from '../components/form';
import Input from '../components/input';
import { signOut } from '../data/auth';
import { getProfile, isUsernameTaken, isUsernameValid, saveProfile } from '../data/profile';

export default function ProfilePage() {
    const [username, setUsername] = useState('');
    const [phone, setPhone] = useState('');
    const [message, setMessage] = useState('');
    const [saving, setSaving] = useState(false);

    async function load() {
        try {
            const profile = await getProfile();
            setUsername(profile?.username ?? '');
            setPhone(profile?.phones?.phone ?? '');
        } catch {
            setMessage('Profila ni mogoče naložiti.');
        }
    }

    async function save() {
        if (!isUsernameValid(username.trim())) {
            setMessage('Uporabniško ime ima od 3 do 20 znakov, brez presledkov.');
            return;
        }
        if (!phone.trim()) {
            setMessage('Vpiši telefon.');
            return;
        }

        setSaving(true);
        setMessage('');
        try {
            await saveProfile(username.trim(), phone.trim());
            router.back();
        } catch (error) {
            setMessage(
                isUsernameTaken(error)
                    ? 'To uporabniško ime je zasedeno.'
                    : 'Ni uspelo. Preveri povezavo.',
            );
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
                Uporabniško ime vidijo vsi prijavljeni. Telefon vidi druga oseba šele, ko je najem
                potrjen.
            </Text>
            <Input
                label="Uporabniško ime"
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="username"
            />
            <Input
                label="Telefon"
                value={phone}
                onChangeText={setPhone}
                autoComplete="tel"
                keyboardType="phone-pad"
            />
            {message ? <Text style={styles.message}>{message}</Text> : null}
            <Button title="Shrani" onPress={save} disabled={saving} />
            <Button title="Odjava" color="#6C6C70" onPress={handleSignOut} />
        </Form>
    );
}

const styles = StyleSheet.create({
    message: { fontSize: 17, color: '#C00000' },
    hint: { fontSize: 15, color: '#6C6C70' },
});
