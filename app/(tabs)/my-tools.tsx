import { router } from 'expo-router';
import { Alert, StyleSheet, Text, View } from 'react-native';
import Button from '../../components/button';
import Footer from '../../components/footer';
import ToolList from '../../components/tool-list';
import { signOut } from '../../data/auth';
import { getMyTools } from '../../data/tools';

async function handleSignOut() {
    try {
        await signOut();
    } catch {
        Alert.alert('Odjava ni uspela', 'Preveri povezavo.');
    }
}

export default function MyTools() {
    return (
        <View style={styles.screen}>
            <ToolList
                title="Moje orodje"
                getTools={getMyTools}
                action={
                    <Text style={styles.signOut} accessibilityRole="button" onPress={handleSignOut}>
                        Odjava
                    </Text>
                }
            />
            <Footer>
                <Button
                    title="Povpraševanja"
                    style={styles.button}
                    onPress={() => router.push('/requests')}
                />
                <Button
                    title="Dodaj orodje"
                    style={styles.button}
                    onPress={() => router.push('/add-tool')}
                />
            </Footer>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1 },
    button: { flex: 1 },
    signOut: { fontSize: 17, color: '#2F6BFF', paddingVertical: 12 },
});
