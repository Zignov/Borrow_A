import { NativeTabs } from 'expo-router/native-tabs';

export default function Layout() {
    return (
        <NativeTabs>
            <NativeTabs.Trigger name="index">
                <NativeTabs.Trigger.Label>Raziskuj</NativeTabs.Trigger.Label>
                <NativeTabs.Trigger.Icon sf="magnifyingglass" />
            </NativeTabs.Trigger>

            <NativeTabs.Trigger name="map">
                <NativeTabs.Trigger.Label>Zemljevid</NativeTabs.Trigger.Label>
                <NativeTabs.Trigger.Icon sf="map" />
            </NativeTabs.Trigger>

            <NativeTabs.Trigger name="rentals">
                <NativeTabs.Trigger.Label>Moji najemi</NativeTabs.Trigger.Label>
                <NativeTabs.Trigger.Icon sf="calendar" />
            </NativeTabs.Trigger>

            <NativeTabs.Trigger name="my-tools">
                <NativeTabs.Trigger.Label>Moje orodje</NativeTabs.Trigger.Label>
                <NativeTabs.Trigger.Icon sf="hammer" />
            </NativeTabs.Trigger>
        </NativeTabs>
    );
}
