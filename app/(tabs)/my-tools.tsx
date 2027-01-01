import { router } from 'expo-router';
import { Alert, Button } from 'react-native';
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
            getTools={getMyTools}
            header={
                <>
                    <Button title="Dodaj orodje" onPress={() => router.push('/add-tool')}></Button>
                    <Button title="Povpraševanja" onPress={() => router.push('/requests')} />
                    <Button title="Odjava" onPress={handleSignOut} />
                </>
            }
        />
    );
}
