import { router } from 'expo-router';
import { Alert, View } from 'react-native';
import Button from '../../components/button';
import ToolList from '../../components/tool-list';
import { signOut } from '../../data/auth';
import { getMyTools } from '../../data/tools';
async function handleSignOut() {
    try {
        await signOut();
    } catch {
        Alert.alert('Odjava ni uspela');
    }
}

export default function MyTools() {
    return (
        <ToolList
            title="Moje orodje"
            getTools={getMyTools}
            header={
                <View style={{ gap: 12 }}>
                    <Button title="Dodaj orodje" onPress={() => router.push('/add-tool')}></Button>
                    <Button title="Povpraševanja" onPress={() => router.push('/requests')} />
                    <Button title="Odjava" onPress={handleSignOut} />
                </View>
            }
        />
    );
}
