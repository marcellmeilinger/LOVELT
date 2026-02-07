import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useOnboarding } from '../../context/OnboardingContext';
import { Colors } from '../../constants/Colors';
import { Ionicons } from '@expo/vector-icons';

export default function LifestyleStep() {
    const router = useRouter();
    const { data, updateData } = useOnboarding();
    const [smoking, setSmoking] = useState(data.smoking);
    const [alcohol, setAlcohol] = useState(data.alcohol);
    const [sports, setSports] = useState(data.sports);

    const handleNext = () => {
        updateData({ smoking, alcohol, sports });
        router.push('/onboarding/step7_career');
    };

    const SelectionGroup = ({ title, value, setValue }: any) => (
        <View style={styles.group}>
            <Text style={styles.groupTitle}>{title}</Text>
            <View style={styles.row}>
                {['None', 'Occasional', 'Regular'].map((opt) => (
                    <TouchableOpacity
                        key={opt}
                        style={[styles.chip, value === opt.toLowerCase() && styles.chipSelected]}
                        onPress={() => setValue(opt.toLowerCase())}
                    >
                        <Text style={[styles.chipText, value === opt.toLowerCase() && styles.chipTextSelected]}>{opt}</Text>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors.text} />
                </TouchableOpacity>

                <Text style={styles.stepTitle}>Lifestyle</Text>

                <SelectionGroup title="Smoking" value={smoking} setValue={setSmoking} />
                <SelectionGroup title="Alcohol" value={alcohol} setValue={setAlcohol} />
                <SelectionGroup title="Sports" value={sports} setValue={setSports} />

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
    group: {
        marginBottom: 25,
    },
    groupTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: Colors.text,
        marginBottom: 10,
    },
    row: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
    },
    chip: {
        paddingVertical: 10,
        paddingHorizontal: 15,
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
