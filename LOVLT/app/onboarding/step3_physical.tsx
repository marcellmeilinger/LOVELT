import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { useOnboarding } from '../../context/OnboardingContext';
import { Colors } from '../../constants/Colors';
import { Ionicons } from '@expo/vector-icons';

export default function PhysicalStep() {
    const router = useRouter();
    const { data, updateData } = useOnboarding();
    const [height, setHeight] = useState(data.height?.toString() || '');
    const [bodyType, setBodyType] = useState(data.bodyType);

    const handleNext = () => {
        updateData({
            height: height ? parseInt(height) : null,
            bodyType
        });
        router.push('/onboarding/step4_intent');
    };

    const BodyTypeOption = ({ label, selected, onPress }: { label: string, selected: boolean, onPress: () => void }) => (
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

                <Text style={styles.stepTitle}>Physical Details</Text>

                <Text style={styles.sectionTitle}>Height (cm)</Text>
                <TextInput
                    style={styles.input}
                    placeholder="e.g. 175"
                    placeholderTextColor={Colors.textSecondary}
                    keyboardType="numeric"
                    value={height}
                    onChangeText={setHeight}
                    maxLength={3}
                />

                <View style={styles.divider} />

                <Text style={styles.sectionTitle}>Body Type</Text>
                <View style={styles.chipContainer}>
                    {['Slim', 'Athletic', 'Average', 'Curvy', 'Plus Size', 'Muscular'].map((type) => (
                        <BodyTypeOption
                            key={type}
                            label={type}
                            selected={bodyType === type}
                            onPress={() => setBodyType(type)}
                        />
                    ))}
                </View>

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
    input: {
        backgroundColor: Colors.inputBackground,
        padding: 15,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.border,
        color: Colors.text,
        fontSize: 16,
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
