import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, Text } from 'react-native';
import Button from '../components/button';
import Form from '../components/form';
import Input from '../components/input';
import { authErrorText, signUp } from '../data/auth';
import { isUsernameTaken, isUsernameValid, saveProfile } from '../data/profile';

export default function SignUp() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [username, setUsername] = useState('');
    const [phone, setPhone] = useState('');
    const [message, setMessage] = useState('');
    const [busy, setBusy] = useState(false);

    async function submit() {
        if (!isUsernameValid(username.trim())) {
            setMessage('Uporabniško ime ima od 3 do 20 znakov, brez presledkov.');
            return;
        }
        if (!email.trim() || !password || !phone.trim()) {
            setMessage('Izpolni vsa polja.');
            return;
        }

        setBusy(true);
        setMessage('');
        try {
            await signUp(email.trim(), password);
        } catch (error) {
            setMessage(authErrorText(error));
            setBusy(false);
            return;
        }

        // the account exists now, so a problem here is solved on the profile page
        try {
            await saveProfile(username.trim(), phone.trim());
        } catch (error) {
            Alert.alert(
                isUsernameTaken(error)
                    ? 'To uporabniško ime je zasedeno.'
                    : 'Profil ni shranjen. Poskusi znova.',
            );
            router.push('/profile');
        }
    }

    return (
        <Form>
            <Input
                label="E-naslov"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="email"
                keyboardType="email-address"
            />
            <Input
                label="Geslo"
                value={password}
                onChangeText={setPassword}
                autoComplete="new-password"
                secureTextEntry
            />
            <Input
                label="Uporabniško ime"
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="username-new"
            />
            <Input
                label="Telefon"
                value={phone}
                onChangeText={setPhone}
                autoComplete="tel"
                keyboardType="phone-pad"
            />
            {message ? <Text style={styles.message}>{message}</Text> : null}
            <Button title="Ustvari račun" onPress={submit} disabled={busy} />
        </Form>
    );
}

const styles = StyleSheet.create({
    message: { fontSize: 17, color: '#C00000' },
});
