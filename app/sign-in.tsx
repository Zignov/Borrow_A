import { useState } from 'react';
import { StyleSheet, Text, TextInput } from 'react-native';
import Button from '../components/button';
import Form from '../components/form';
import { signIn, signUp } from '../data/auth';

function errorText(error: unknown) {
    const { name, code } = error as { name?: string; code?: string };
    if (name === 'AuthRetryableFetchError') return 'Ni povezave.';
    if (code === 'user_already_exists') return 'Ta e-naslov že ima račun.';
    if (code === 'weak_password') return 'Geslo je prekratko.';
    return 'Ni uspelo. Preveri e-naslov in geslo.';
}

export default function SignIn() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [busy, setBusy] = useState(false);

    async function submit(action: typeof signIn) {
        setBusy(true);
        setMessage('');
        try {
            await action(email.trim(), password);
        } catch (error) {
            setMessage(errorText(error));
        }
        setBusy(false);
    }

    return (
        <Form>
            <Text style={styles.heading}>Borrow</Text>
            <TextInput
                style={styles.input}
                placeholder="E-naslov"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="email"
                keyboardType="email-address"
            />
            <TextInput
                style={styles.input}
                placeholder="Geslo"
                value={password}
                onChangeText={setPassword}
                autoComplete="current-password"
                returnKeyType="go"
                onSubmitEditing={() => submit(signIn)}
                secureTextEntry
            />
            {message ? <Text>{message}</Text> : null}
            <Button title="Prijava" onPress={() => submit(signIn)} disabled={busy} />
            <Button title="Ustvari račun" onPress={() => submit(signUp)} disabled={busy} />
        </Form>
    );
}

const styles = StyleSheet.create({
    heading: { fontSize: 44, fontWeight: '700' },
    input: { backgroundColor: 'white', borderRadius: 12, padding: 16, fontSize: 17 },
});
