import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Button from '../../components/button';
import Footer from '../../components/footer';
import ToolList from '../../components/tool-list';
import { getRequests } from '../../data/bookings';
import { getMyTools } from '../../data/tools';
import { useLoad } from '../../lib/use-load';

export default function MyTools() {
    const [waiting, setWaiting] = useState(0);

    async function countWaiting() {
        try {
            const requests = await getRequests();
            setWaiting(requests.filter((request) => request.status === 'requested').length);
        } catch {
            setWaiting(0);
        }
    }

    useLoad(countWaiting);

    return (
        <View style={styles.screen}>
            <ToolList
                title="Moje orodje"
                getTools={getMyTools}
                action={
                    <Text
                        style={styles.profile}
                        accessibilityRole="button"
                        onPress={() => router.push('/profile')}
                    >
                        Profil
                    </Text>
                }
            />
            <Footer>
                <Button
                    title={waiting ? `Povpraševanja (${waiting})` : 'Povpraševanja'}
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
    profile: { fontSize: 17, color: '#2F6BFF', paddingVertical: 12 },
});
