import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Image, StyleSheet, Text, TextInput } from 'react-native';
import Button from '../components/button';
import Form from '../components/form';
import { isProfileMissing } from '../data/profile';
import { addTool, uploadPhoto } from '../data/tools';
import * as ImagePicker from 'expo-image-picker';

export default function AddTool() {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [area, setArea] = useState('');
    const [price, setPrice] = useState('');
    const [message, setMessage] = useState('');
    const [saving, setSaving] = useState(false);
    const [photo, setPhoto] = useState<string>();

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
            await addTool({
                title,
                description,
                area,
                price_per_day: Number(price),
                photo: photo ? await uploadPhoto(photo) : null,
            });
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
            <TextInput
                style={styles.input}
                placeholder="Ime orodja"
                value={title}
                onChangeText={setTitle}
            />
            <TextInput
                style={styles.input}
                placeholder="Opis"
                value={description}
                onChangeText={setDescription}
                multiline
            />
            <TextInput
                style={styles.input}
                placeholder="Kraj"
                value={area}
                onChangeText={setArea}
            />
            <TextInput
                style={styles.input}
                placeholder="Cena na dan (€)"
                value={price}
                onChangeText={setPrice}
                keyboardType="number-pad"
            />
            {photo ? <Image source={{ uri: photo }} style={styles.photo} /> : null}
            <Button title="Izberi fotografijo" onPress={pickPhoto} />
            {message ? <Text>{message}</Text> : null}
            <Button title="Shrani" onPress={save} disabled={saving} />
        </Form>
    );
}

const styles = StyleSheet.create({
    input: { backgroundColor: 'white', borderRadius: 12, padding: 16, fontSize: 17 },
    photo: { height: 160, borderRadius: 12 },
});
