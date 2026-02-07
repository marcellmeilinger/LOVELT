import { Stack } from 'expo-router';
import { OnboardingProvider } from '../../context/OnboardingContext';

export default function OnboardingLayout() {
    return (
        <OnboardingProvider>
            <Stack
                screenOptions={{
                    headerShown: false, // We'll likely use a custom progress header
                    animation: 'slide_from_right',
                }}
            >
                <Stack.Screen name="step1_identity" options={{ title: 'Identity' }} />
                {/* Other screens will be auto-detected, but good to be explicit if tracking progress */}
            </Stack>
        </OnboardingProvider>
    );
}
