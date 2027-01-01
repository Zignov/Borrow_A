import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import Button from '../components/button';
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
        <View style={styles.screen}>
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
            <Button title="Prijava" onPress={() => submit(signIn)} />
            <Button title="Ustvari račun" onPress={() => submit(signUp)} />
            <Text>{message}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, padding: 16, gap: 12, backgroundColor: '#F2F2F7' },
    input: { backgroundColor: 'white', borderRadius: 12, padding: 16, fontSize: 17 },
});
