import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Image, StyleSheet, Text } from 'react-native';
import Button from './button';
import Form from './form';
import Input from './input';
import { isProfileMissing } from '../data/profile';
import { photoUrl, saveTool, Tool } from '../data/tools';
import * as ImagePicker from 'expo-image-picker';

export default function ToolForm({ tool }: { tool?: Tool }) {
    const [title, setTitle] = useState(tool?.title ?? '');
    const [description, setDescription] = useState(tool?.description ?? '');
    const [area, setArea] = useState(tool?.area ?? '');
    const [price, setPrice] = useState(tool ? String(tool.price_per_day) : '');
    const [message, setMessage] = useState('');
    const [saving, setSaving] = useState(false);
    const [photo, setPhoto] = useState<string>();

    const shownPhoto = photo ?? (tool?.photo ? photoUrl(tool.photo) : undefined);

    async function pickPhoto() {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            quality: 0.5,
        });
        if (!result.canceled) {
            setPhoto(result.assets[0].uri);
        }
    }

    async function save() {
        if (!title || !description || !area || !Number(price)) {
            setMessage('Izpolni vsa polja.');
            return;
        }

        setSaving(true);
        setMessage('');
        try {
            await saveTool({ title, description, area, price_per_day: Number(price) }, photo, tool);
            router.back();
        } catch (error) {
            if (isProfileMissing(error)) {
                Alert.alert('Najprej izpolni profil');
                router.push('/profile');
            } else {
                setMessage('Ni uspelo. Preveri povezavo.');
            }
        }
        setSaving(false);
    }

    return (
        <Form>
            <Input label="Ime orodja" value={title} onChangeText={setTitle} />
            <Input label="Opis" value={description} onChangeText={setDescription} multiline />
            <Input label="Kraj" value={area} onChangeText={setArea} />
            <Input
                label="Cena na dan (€)"
                value={price}
                onChangeText={setPrice}
                keyboardType="number-pad"
            />
            {shownPhoto ? <Image source={{ uri: shownPhoto }} style={styles.photo} /> : null}
            <Button title="Izberi fotografijo" onPress={pickPhoto} />
            {message ? <Text style={styles.message}>{message}</Text> : null}
            <Button title="Shrani" onPress={save} disabled={saving} />
        </Form>
    );
}

const styles = StyleSheet.create({
    message: { fontSize: 17, color: '#C00000' },
    photo: { height: 160, borderRadius: 12 },
});
