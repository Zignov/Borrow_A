import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Text } from 'react-native';
import ToolForm from '../../components/tool-form';
import { getTool, Tool } from '../../data/tools';

export default function EditTool() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const [tool, setTool] = useState<Tool>();
    const [message, setMessage] = useState('Nalagam...');

    useEffect(() => {
        getTool(id)
            .then(setTool)
            .catch(() => setMessage('Orodja ni mogoče naložiti.'));
    }, []);

    if (!tool) return <Text>{message}</Text>;
    return <ToolForm tool={tool} />;
}
