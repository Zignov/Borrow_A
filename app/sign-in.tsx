import { useState } from 'react';
import { StyleSheet, Text, TextInput } from 'react-native';
import Button from '../components/button';
import Form from '../components/form';
import { signIn, signUp } from '../data/auth';

export default function SignIn() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    async function submit(action: typeof signIn) {
        setMessage('');
        try {
            await action(email, password);
        } catch {
            setMessage('Ni uspelo. Preveri e-naslov in geslo.');
        }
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
                keyboardType="email-address"
            />
            <TextInput
                style={styles.input}
                placeholder="Geslo"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
            />
            {message ? <Text>{message}</Text> : null}
            <Button title="Prijava" onPress={() => submit(signIn)} />
            <Button title="Ustvari račun" onPress={() => submit(signUp)} />
        </Form>
    );
}

const styles = StyleSheet.create({
    heading: { fontSize: 44, fontWeight: '700' },
    input: { backgroundColor: 'white', borderRadius: 12, padding: 16, fontSize: 17 },
});
