import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useOnboarding } from '../../context/OnboardingContext';
import { Colors } from '../../constants/Colors';
import { Ionicons } from '@expo/vector-icons';

const INTERESTS = [
    'Travel', 'Music', 'Movies', 'Books', 'Gaming', 'Cooking', 'Fitness', 'Art',
    'Photography', 'Nature', 'Pets', 'Fashion', 'Technology', 'Science', 'History'
];

export default function InterestsStep() {
    const router = useRouter();
    const { data, updateData } = useOnboarding();
    const [selectedInterests, setSelectedInterests] = useState<string[]>(data.interests);
    const [matchPref, setMatchPref] = useState(data.matchPreference);

    const toggleInterest = (interest: string) => {
        if (selectedInterests.includes(interest)) {
            setSelectedInterests(selectedInterests.filter(i => i !== interest));
        } else {
            setSelectedInterests([...selectedInterests, interest]);
        }
    };

    const handleNext = () => {
        updateData({ interests: selectedInterests, matchPreference: matchPref });
        router.push('/onboarding/step9_communication');
    };

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors.text} />
                </TouchableOpacity>

                <Text style={styles.stepTitle}>Interests</Text>
                <Text style={styles.subtitle}>Select at least 3</Text>

                <View style={styles.chipContainer}>
                    {INTERESTS.map((interest) => (
                        <TouchableOpacity
                            key={interest}
                            style={[styles.chip, selectedInterests.includes(interest) && styles.chipSelected]}
                            onPress={() => toggleInterest(interest)}
                        >
                            <Text style={[styles.chipText, selectedInterests.includes(interest) && styles.chipTextSelected]}>{interest}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <View style={styles.divider} />

                <Text style={styles.sectionTitle}>Matching Preference</Text>
                <View style={styles.row}>
                    <TouchableOpacity
                        style={[styles.prefOption, matchPref === 'similar' && styles.prefOptionSelected]}
                        onPress={() => setMatchPref('similar')}
                    >
                        <Text style={[styles.prefText, matchPref === 'similar' && styles.prefTextSelected]}>Similar Interests</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.prefOption, matchPref === 'different' && styles.prefOptionSelected]}
                        onPress={() => setMatchPref('different')}
                    >
                        <Text style={[styles.prefText, matchPref === 'different' && styles.prefTextSelected]}>Explore New</Text>
                    </TouchableOpacity>
                </View>

            </ScrollView>

            <TouchableOpacity
                style={[styles.nextButton, selectedInterests.length < 3 && styles.nextButtonDisabled]}
                onPress={handleNext}
                disabled={selectedInterests.length < 3}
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
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        color: Colors.textSecondary,
        marginBottom: 30,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: Colors.text,
        marginBottom: 15,
    },
    chipContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
    },
    chip: {
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 25,
        backgroundColor: Colors.cardBackground,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    chipSelected: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
    },
    chipText: {
        color: Colors.text,
        fontSize: 14,
    },
    chipTextSelected: {
        color: 'white',
        fontWeight: 'bold',
    },
    divider: {
        height: 1,
        backgroundColor: Colors.border,
        marginVertical: 30,
    },
    row: {
        flexDirection: 'row',
        gap: 10,
    },
    prefOption: {
        flex: 1,
        padding: 15,
        alignItems: 'center',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.border,
        backgroundColor: Colors.cardBackground,
    },
    prefOptionSelected: {
        borderColor: Colors.primary,
        backgroundColor: 'rgba(230, 165, 126, 0.1)',
    },
    prefText: {
        color: Colors.text,
        fontWeight: '500',
    },
    prefTextSelected: {
        color: Colors.primary,
        fontWeight: 'bold',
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
    nextButtonDisabled: {
        backgroundColor: Colors.textSecondary,
        opacity: 0.5,
    },
    nextButtonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
        marginRight: 10,
    },
});
