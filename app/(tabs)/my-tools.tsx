import { Alert, Button, Text, View } from 'react-native';
import { signOut } from '../../data/auth';

export default function MyTools() {
    async function handleSignOut() {
        try {
            await signOut();
        } catch {
            Alert.alert('Odjava ni uspela');
        }
    }

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text>Moje orodje</Text>
            <Button title="Odjava" onPress={handleSignOut} />
        </View>
    );
}

