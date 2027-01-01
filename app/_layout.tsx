import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

export default function RootLayout() {
    const [signedIn, setSignedIn] = useState<boolean>();

    useEffect(() => {
        supabase.auth.onAuthStateChange((event, session) => setSignedIn(session !== null));
    }, []);

    if (signedIn === undefined) return null;
    return (
        <Stack
            screenOptions={{
                // without its own colour the iPhone header is see-through and covers the page
                headerTransparent: false,
                headerStyle: { backgroundColor: '#F2F2F7' },
                headerShadowVisible: false,
                headerBackButtonDisplayMode: 'minimal',
            }}
        >
            <Stack.Protected guard={signedIn}>
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                <Stack.Screen name="tool/[id]" options={{ title: 'Orodje' }} />
                <Stack.Screen name="book/[id]" options={{ title: 'Rezervacija' }} />
                <Stack.Screen name="requests" options={{ title: 'Povpraševanja' }} />
                <Stack.Screen name="edit/[id]" options={{ title: 'Uredi orodje' }} />
                <Stack.Screen name="profile" options={{ title: 'Profil' }} />
                <Stack.Screen name="add-tool" options={{ title: 'Novo orodje' }} />
            </Stack.Protected>
            <Stack.Protected guard={!signedIn}>
                <Stack.Screen name="sign-in" options={{ headerShown: false }} />
                <Stack.Screen name="sign-up" options={{ title: 'Nov račun' }} />
            </Stack.Protected>
        </Stack>
    );
}
