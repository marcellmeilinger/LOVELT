import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useOnboarding } from '../../context/OnboardingContext';
import { Colors } from '../../constants/Colors';
import { Ionicons } from '@expo/vector-icons';

export default function IdentityStep() {
    const router = useRouter();
    const { data, updateData } = useOnboarding();

    const [gender, setGender] = useState(data.gender);
    const [partnerGender, setPartnerGender] = useState(data.partnerGender);

    const handleNext = () => {
        if (gender && partnerGender) {
            updateData({ gender, partnerGender });
            router.push('/onboarding/step2_preferences');
        }
    };

    const Option = ({ label, selected, onPress }: { label: string, selected: boolean, onPress: () => void }) => (
        <TouchableOpacity
            style={[styles.option, selected && styles.optionSelected]}
            onPress={onPress}
        >
            <Text style={[styles.optionText, selected && styles.optionTextSelected]}>{label}</Text>
            {selected && <Ionicons name="checkmark-circle" size={24} color={Colors.gradientStart} />}
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.stepTitle}>Tell us about yourself</Text>
                <Text style={styles.sectionTitle}>I am a...</Text>

                <Option
                    label="Man"
                    selected={gender === 'male'}
                    onPress={() => setGender('male')}
                />
                <Option
                    label="Woman"
                    selected={gender === 'female'}
                    onPress={() => setGender('female')}
                />
                <Option
                    label="Non-binary"
                    selected={gender === 'non-binary'}
                    onPress={() => setGender('non-binary')}
                />

                <View style={styles.divider} />

                <Text style={styles.sectionTitle}>Looking for...</Text>
                <Option
                    label="Men"
                    selected={partnerGender === 'male'}
                    onPress={() => setPartnerGender('male')}
                />
                <Option
                    label="Women"
                    selected={partnerGender === 'female'}
                    onPress={() => setPartnerGender('female')}
                />
                <Option
                    label="Everyone"
                    selected={partnerGender === 'everyone'}
                    onPress={() => setPartnerGender('everyone')}
                />
            </ScrollView>

            <TouchableOpacity
                style={[styles.nextButton, (!gender || !partnerGender) && styles.nextButtonDisabled]}
                onPress={handleNext}
                disabled={!gender || !partnerGender}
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
    stepTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: Colors.text,
        marginBottom: 30,
        textAlign: 'center',
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: Colors.textSecondary,
        marginBottom: 15,
        marginTop: 10,
    },
    divider: {
        height: 1,
        backgroundColor: Colors.border,
        marginVertical: 30,
    },
    option: {
        backgroundColor: Colors.cardBackground,
        padding: 20,
        borderRadius: 16,
        marginBottom: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderWidth: 1,
        borderColor: 'transparent',
    },
    optionSelected: {
        borderColor: Colors.gradientStart,
        backgroundColor: 'rgba(230, 165, 126, 0.1)',
    },
    optionText: {
        fontSize: 16,
        color: Colors.text,
        fontWeight: '500',
    },
    optionTextSelected: {
        color: Colors.gradientStart,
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
        shadowOpacity: 0,
    },
    nextButtonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
        marginRight: 10,
    },
});
