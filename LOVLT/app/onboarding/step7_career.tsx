import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { useOnboarding } from '../../context/OnboardingContext';
import { Colors } from '../../constants/Colors';
import { Ionicons } from '@expo/vector-icons';

export default function CareerStep() {
    const router = useRouter();
    const { data, updateData } = useOnboarding();
    const [education, setEducation] = useState(data.education || '');
    const [occupation, setOccupation] = useState(data.occupation || '');

    const handleNext = () => {
        updateData({ education, occupation });
        router.push('/onboarding/step8_interests');
    };

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors.text} />
                </TouchableOpacity>

                <Text style={styles.stepTitle}>Career & Education</Text>

                <Text style={styles.label}>Highest Education Level</Text>
                <TextInput
                    style={styles.input}
                    placeholder="e.g. Bachelor's Degree"
                    placeholderTextColor={Colors.textSecondary}
                    value={education}
                    onChangeText={setEducation}
                />

                <Text style={styles.label}>Occupation</Text>
                <TextInput
                    style={styles.input}
                    placeholder="e.g. Software Engineer"
                    placeholderTextColor={Colors.textSecondary}
                    value={occupation}
                    onChangeText={setOccupation}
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
    label: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.text,
        marginBottom: 10,
        marginTop: 10,
    },
    input: {
        backgroundColor: Colors.inputBackground,
        padding: 15,
        borderRadius: 12,
        marginBottom: 25,
        borderWidth: 1,
        borderColor: Colors.border,
        color: Colors.text,
        fontSize: 16,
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
