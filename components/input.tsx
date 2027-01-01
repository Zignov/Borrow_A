import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';

export default function Input({ label, ...props }: TextInputProps & { label: string }) {
    return (
        <View style={styles.field}>
            <Text style={styles.label}>{label}</Text>
            <TextInput
                style={styles.input}
                accessibilityLabel={label}
                placeholderTextColor="#6C6C70"
                {...props}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    field: { gap: 4 },
    label: { fontSize: 15, color: '#3C3C43' },
    input: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 16,
        fontSize: 17,
        color: 'black',
    },
});
