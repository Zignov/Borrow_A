import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import Button from '../components/button';
import Form from '../components/form';
import Input from '../components/input';
import { authErrorText, signIn } from '../data/auth';

export default function SignIn() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [busy, setBusy] = useState(false);

    async function submit() {
        setBusy(true);
        setMessage('');
        try {
            await signIn(email.trim(), password);
        } catch (error) {
            setMessage(authErrorText(error));
        }
        setBusy(false);
    }

    return (
        <Form>
            <Text style={styles.heading}>Borrow</Text>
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
                autoComplete="current-password"
                returnKeyType="go"
                onSubmitEditing={submit}
                secureTextEntry
            />
            {message ? <Text style={styles.message}>{message}</Text> : null}
            <Button title="Prijava" onPress={submit} disabled={busy} />
            <Button title="Ustvari račun" onPress={() => router.push('/sign-up')} />
        </Form>
    );
}

const styles = StyleSheet.create({
    message: { fontSize: 17, color: '#C00000' },
    heading: { fontSize: 44, fontWeight: '700' },
});
