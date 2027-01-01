import { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Footer({ children }: { children: ReactNode }) {
    const insets = useSafeAreaInsets();

    return <View style={[styles.footer, { paddingBottom: insets.bottom + 12 }]}>{children}</View>;
}

const styles = StyleSheet.create({
    footer: {
        flexDirection: 'row',
        gap: 12,
        paddingTop: 12,
        paddingHorizontal: 16,
        backgroundColor: '#F2F2F7',
    },
});
