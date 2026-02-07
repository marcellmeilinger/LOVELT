import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useOnboarding } from '../../context/OnboardingContext';
import { Colors } from '../../constants/Colors';
import { Ionicons } from '@expo/vector-icons';

export default function MediaStep() {
    const router = useRouter();
    const { data, resetData } = useOnboarding();

    const handleFinish = () => {
        // Here we would normally save 'data' to the database.
        console.log('Final Onboarding Data:', JSON.stringify(data, null, 2));

        // Reset wizard state? Maybe not if we want to persist if they come back.
        // For now, simple redirect.
        router.replace('/(tabs)');
    };

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors.text} />
                </TouchableOpacity>

                <Text style={styles.stepTitle}>Photos</Text>
                <Text style={styles.subtitle}>Add your best shots (Min 2)</Text>

                <View style={styles.photoGrid}>
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <TouchableOpacity key={i} style={styles.photoPlaceholder}>
                            <Ionicons name="add" size={40} color={Colors.border} />
                        </TouchableOpacity>
                    ))}
                </View>

                <View style={styles.infoBox}>
                    <Ionicons name="information-circle" size={24} color={Colors.primary} />
                    <Text style={styles.infoText}>
                        Your photos will be blurred until you exchange a few messages with your match!
                    </Text>
                </View>

            </ScrollView>

            <TouchableOpacity
                style={styles.nextButton}
                onPress={handleFinish}
            >
                <Text style={styles.nextButtonText}>Finish Setup</Text>
                <Ionicons name="checkmark-circle" size={24} color="white" />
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
    photoGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 15,
        justifyContent: 'center',
    },
    photoPlaceholder: {
        width: 100,
        height: 150,
        backgroundColor: Colors.cardBackground,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.border,
        borderStyle: 'dashed',
        alignItems: 'center',
        justifyContent: 'center',
    },
    infoBox: {
        flexDirection: 'row',
        backgroundColor: 'rgba(230, 165, 126, 0.1)',
        padding: 15,
        borderRadius: 12,
        marginTop: 40,
        alignItems: 'center',
    },
    infoText: {
        marginLeft: 10,
        color: Colors.text,
        flex: 1,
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
