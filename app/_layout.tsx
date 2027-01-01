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
        <Stack>
            <Stack.Protected guard={signedIn}>
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                <Stack.Screen name="tool/[id]" options={{ title: '' }} />
                <Stack.Screen
                    name="book/[id]"
                    options={{ title: 'Rezervacija', headerBackButtonDisplayMode: 'minimal' }}
                />
                <Stack.Screen
                    name="requests"
                    options={{ title: 'Povpraševanja', headerBackButtonDisplayMode: 'minimal' }}
                />
                <Stack.Screen
                    name="edit/[id]"
                    options={{ title: 'Uredi orodje', headerBackButtonDisplayMode: 'minimal' }}
                />
                <Stack.Screen
                    name="profile"
                    options={{ title: 'Profil', headerBackButtonDisplayMode: 'minimal' }}
                />
                <Stack.Screen
                    name="add-tool"
                    options={{ title: 'Novo orodje', headerBackButtonDisplayMode: 'minimal' }}
                />
            </Stack.Protected>
            <Stack.Protected guard={!signedIn}>
                <Stack.Screen name="sign-in" options={{ headerShown: false }} />
            </Stack.Protected>
        </Stack>
    );
}
