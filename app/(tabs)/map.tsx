import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getTools, Tool } from '../../data/tools';
import { placeOf, slovenia } from '../../lib/region';
import { useLoad } from '../../lib/use-load';

export default function MapPage() {
    const insets = useSafeAreaInsets();
    const [tools, setTools] = useState<Tool[]>([]);
    const [message, setMessage] = useState('');

    async function load() {
        try {
            const result = (await getTools()).filter(placeOf);
            setTools(result);
            setMessage(result.length === 0 ? 'Nobeno orodje še nima lokacije.' : '');
        } catch {
            setMessage('Ni povezave.');
        }
    }

    useLoad(load);

    return (
        <View style={styles.screen}>
            <MapView style={styles.screen} initialRegion={slovenia}>
                {tools.map((tool) => (
                    <Marker
                        key={tool.id}
                        coordinate={placeOf(tool)!}
                        title={tool.title}
                        description={`${tool.price_per_day} € na dan, tapni za več`}
                        onCalloutPress={() => router.push(`/tool/${tool.id}`)}
                    />
                ))}
            </MapView>
            {message ? (
                <Text style={[styles.message, { top: insets.top + 12 }]}>{message}</Text>
            ) : null}
        </View>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1 },
    message: {
        position: 'absolute',
        alignSelf: 'center',
        backgroundColor: 'white',
        padding: 12,
        fontSize: 17,
    },
});
