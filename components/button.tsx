import { Pressable, StyleSheet, Text } from 'react-native';

type Props = {
    title: string;
    onPress: () => void;
    color?: string;
    disabled?: boolean;
};

export default function Button({ title, onPress, color = '#2F6BFF', disabled }: Props) {
    return (
        <Pressable
            accessibilityRole="button"
            onPress={onPress}
            disabled={disabled}
            style={[styles.button, { backgroundColor: color, opacity: disabled ? 0.5 : 1 }]}
        >
            <Text style={styles.text}>{title}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: { borderRadius: 12, paddingVertical: 14, paddingHorizontal: 24 },
    text: { color: 'white', fontSize: 17, fontWeight: '600', textAlign: 'center' },
});
