import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect } from 'react';

export function useLoad(load: () => void) {
    // right after signing in the focus effect does not run, so load once here too
    useEffect(() => {
        load();
    }, []);

    useFocusEffect(
        useCallback(() => {
            load();
        }, []),
    );
}
