export const slovenia = {
    latitude: 46.12,
    longitude: 14.99,
    latitudeDelta: 2.2,
    longitudeDelta: 3.4,
};

export type Place = { latitude: number; longitude: number };

// the part of the map around one place
export function around(place: Place) {
    return { ...place, latitudeDelta: 0.02, longitudeDelta: 0.02 };
}

// about 100 m, so the exact home is not public
export function roundPlace({ latitude, longitude }: Place) {
    return { latitude: Number(latitude.toFixed(3)), longitude: Number(longitude.toFixed(3)) };
}

export function placeOf(tool?: { latitude: number | null; longitude: number | null }) {
    if (tool?.latitude == null || tool.longitude == null) return undefined;
    return { latitude: tool.latitude, longitude: tool.longitude };
}
