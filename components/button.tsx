import { Pressable, StyleProp, StyleSheet, Text, ViewStyle } from 'react-native';

type Props = {
    title: string;
    onPress: () => void;
    color?: string;
    disabled?: boolean;
    style?: StyleProp<ViewStyle>;
};

export default function Button({ title, onPress, color = '#2F6BFF', disabled, style }: Props) {
    return (
        <Pressable
            accessibilityRole="button"
            onPress={onPress}
            disabled={disabled}
            style={({ pressed }) => [
                styles.button,
                { backgroundColor: color, opacity: disabled || pressed ? 0.5 : 1 },
                style,
            ]}
        >
            <Text style={styles.text} numberOfLines={1} adjustsFontSizeToFit>
                {title}
            </Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: { borderRadius: 12, paddingVertical: 14, paddingHorizontal: 8 },
    text: { color: 'white', fontSize: 17, fontWeight: '600', textAlign: 'center' },
});
