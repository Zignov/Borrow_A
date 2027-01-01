import { ReactNode } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Form({ children }: { children: ReactNode }) {
    const insets = useSafeAreaInsets();

    return (
        <ScrollView
            style={styles.screen}
            contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 16 }]}
            automaticallyAdjustKeyboardInsets
            keyboardDismissMode="interactive"
            keyboardShouldPersistTaps="handled"
        >
            {children}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    screen: { backgroundColor: '#F2F2F7' },
    content: { flexGrow: 1, justifyContent: 'flex-end', padding: 16, gap: 12 },
});
