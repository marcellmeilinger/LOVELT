import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useOnboarding } from '../../context/OnboardingContext';
import { Colors } from '../../constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import Slider from '@react-native-community/slider';

export default function PreferencesStep() {
    const router = useRouter();
    const { data, updateData } = useOnboarding();
    const [distance, setDistance] = useState(data.distance);
    // Using simple separate sliders for min/max age as a simpler alternative to multi-slider for now
    // or just one slider for max age and assuming min is 18
    const [minAge, setMinAge] = useState(data.ageRange[0]);
    const [maxAge, setMaxAge] = useState(data.ageRange[1]);

    const handleNext = () => {
        updateData({
            distance,
            ageRange: [minAge, maxAge]
        });
        router.push('/onboarding/step3_physical');
    };

    const handleMinAgeChange = (val: number) => {
        const newMin = Math.floor(val);
        if (newMin < maxAge) setMinAge(newMin);
    }

    const handleMaxAgeChange = (val: number) => {
        const newMax = Math.floor(val);
        if (newMax > minAge) setMaxAge(newMax);
    }

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors.text} />
                </TouchableOpacity>

                <Text style={styles.stepTitle}>Your Preferences</Text>

                <Text style={styles.sectionTitle}>Maximum Distance: {Math.floor(distance)} km</Text>
                <Slider
                    style={{ width: '100%', height: 40 }}
                    minimumValue={1}
                    maximumValue={100}
                    minimumTrackTintColor={Colors.gradientStart}
                    maximumTrackTintColor={Colors.border}
                    thumbTintColor={Colors.primary}
                    value={distance}
                    onValueChange={setDistance}
                />

                <View style={styles.divider} />

                <Text style={styles.sectionTitle}>Age Range: {minAge} - {maxAge}</Text>

                <Text style={styles.subLabel}>Min Age</Text>
                <Slider
                    style={{ width: '100%', height: 40 }}
                    minimumValue={18}
                    maximumValue={80}
                    minimumTrackTintColor={Colors.gradientStart}
                    maximumTrackTintColor={Colors.border}
                    thumbTintColor={Colors.primary}
                    value={minAge}
                    onValueChange={handleMinAgeChange}
                />

                <Text style={styles.subLabel}>Max Age</Text>
                <Slider
                    style={{ width: '100%', height: 40 }}
                    minimumValue={18}
                    maximumValue={100}
                    minimumTrackTintColor={Colors.gradientStart}
                    maximumTrackTintColor={Colors.border}
                    thumbTintColor={Colors.primary}
                    value={maxAge}
                    onValueChange={handleMaxAgeChange}
                />

            </ScrollView>

            <TouchableOpacity
                style={styles.nextButton}
                onPress={handleNext}
            >
                <Text style={styles.nextButtonText}>Next</Text>
                <Ionicons name="arrow-forward" size={20} color="white" />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    content: {
        padding: 20,
        paddingTop: 60,
    },
    backButton: {
        marginBottom: 20,
    },
    stepTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: Colors.text,
        marginBottom: 30,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: Colors.text,
        marginBottom: 10,
        marginTop: 10,
    },
    subLabel: {
        fontSize: 14,
        color: Colors.textSecondary,
        marginBottom: 5,
        marginTop: 10,
    },
    divider: {
        height: 1,
        backgroundColor: Colors.border,
        marginVertical: 30,
    },
    nextButton: {
        backgroundColor: Colors.primary,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        borderRadius: 30,
        margin: 20,
        marginTop: 0,
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    nextButtonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
        marginRight: 10,
    },
});
