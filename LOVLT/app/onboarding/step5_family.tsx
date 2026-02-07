import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { useOnboarding } from '../../context/OnboardingContext';
import { Colors } from '../../constants/Colors';
import { Ionicons } from '@expo/vector-icons';

export default function FamilyStep() {
    const router = useRouter();
    const { data, updateData } = useOnboarding();
    const [children, setChildren] = useState(data.children);
    const [petOwner, setPetOwner] = useState(data.petOwner);
    const [petType, setPetType] = useState(data.petDetails?.type || '');
    const [petSize, setPetSize] = useState(data.petDetails?.size || '');
    const [petBreed, setPetBreed] = useState(data.petDetails?.breed || '');

    const handleNext = () => {
        updateData({
            children,
            petOwner,
            petDetails: petOwner ? { type: petType, size: petSize, breed: petBreed } : null
        });
        router.push('/onboarding/step6_lifestyle');
    };

    const SelectionChip = ({ label, selected, onPress }: any) => (
        <TouchableOpacity
            style={[styles.chip, selected && styles.chipSelected]}
            onPress={onPress}
        >
            <Text style={[styles.chipText, selected && styles.chipTextSelected]}>{label}</Text>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors.text} />
                </TouchableOpacity>

                <Text style={styles.stepTitle}>Family & Pets</Text>

                <Text style={styles.sectionTitle}>Do you have children?</Text>
                <View style={styles.chipContainer}>
                    {['No', 'Yes', 'Prefer not to say', 'Planning to have'].map((opt) => (
                        <SelectionChip
                            key={opt}
                            label={opt}
                            selected={children === opt}
                            onPress={() => setChildren(opt)}
                        />
                    ))}
                </View>

                <View style={styles.divider} />

                <Text style={styles.sectionTitle}>Do you have pets?</Text>
                <View style={styles.row}>
                    <SelectionChip label="No" selected={petOwner === false} onPress={() => setPetOwner(false)} />
                    <SelectionChip label="Yes" selected={petOwner === true} onPress={() => setPetOwner(true)} />
                </View>

                {petOwner && (
                    <View style={styles.petDetails}>
                        <Text style={styles.subLabel}>Type (Dog, Cat, etc.)</Text>
                        <TextInput style={styles.input} value={petType} onChangeText={setPetType} />

                        <Text style={styles.subLabel}>Size</Text>
                        <TextInput style={styles.input} value={petSize} onChangeText={setPetSize} />

                        <Text style={styles.subLabel}>Breed</Text>
                        <TextInput style={styles.input} value={petBreed} onChangeText={setPetBreed} />
                    </View>
                )}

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
    chipContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
    },
    row: {
        flexDirection: 'row',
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
    petDetails: {
        marginTop: 20,
        padding: 15,
        backgroundColor: Colors.cardBackground,
        borderRadius: 12,
    },
    subLabel: {
        color: Colors.textSecondary,
        marginBottom: 5,
        marginTop: 10,
    },
    input: {
        backgroundColor: Colors.inputBackground,
        padding: 10,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: Colors.border,
        color: Colors.text,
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
