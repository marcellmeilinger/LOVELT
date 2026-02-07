import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useOnboarding } from '../../context/OnboardingContext';
import { Colors } from '../../constants/Colors';
import { Ionicons } from '@expo/vector-icons';

export default function IntentStep() {
    const router = useRouter();
    const { data, updateData } = useOnboarding();
    const [intent, setIntent] = useState(data.relationshipIntent);

    const handleNext = () => {
        if (intent) {
            updateData({ relationshipIntent: intent });
            router.push('/onboarding/step5_family');
        }
    };

    const Option = ({ label, value, selected, onPress, icon }: any) => (
        <TouchableOpacity
            style={[styles.option, selected && styles.optionSelected]}
            onPress={onPress}
        >
            <View style={styles.iconContainer}>
                <Ionicons name={icon} size={24} color={selected ? 'white' : Colors.primary} />
            </View>
            <Text style={[styles.optionText, selected && styles.optionTextSelected]}>{label}</Text>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors.text} />
                </TouchableOpacity>

                <Text style={styles.stepTitle}>Relationship Goals</Text>
                <Text style={styles.subtitle}>What are you looking for?</Text>

                <Option
                    label="Long-term partner"
                    value="long-term"
                    selected={intent === 'long-term'}
                    onPress={() => setIntent('long-term')}
                    icon="heart"
                />
                <Option
                    label="Short-term fun"
                    value="short-term"
                    selected={intent === 'short-term'}
                    onPress={() => setIntent('short-term')}
                    icon="flame"
                />
                <Option
                    label="Just chatting"
                    value="chat"
                    selected={intent === 'chat'}
                    onPress={() => setIntent('chat')}
                    icon="chatbubbles"
                />
                <Option
                    label="Undecided"
                    value="undecided"
                    selected={intent === 'undecided'}
                    onPress={() => setIntent('undecided')}
                    icon="help-circle"
                />

            </ScrollView>

            <TouchableOpacity
                style={[styles.nextButton, !intent && styles.nextButtonDisabled]}
                onPress={handleNext}
                disabled={!intent}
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
    option: {
        backgroundColor: Colors.cardBackground,
        padding: 20,
        borderRadius: 16,
        marginBottom: 15,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colors.border,
    },
    optionSelected: {
        borderColor: Colors.primary,
        backgroundColor: Colors.primary,
    },
    iconContainer: {
        width: 40,
        alignItems: 'center',
        marginRight: 10,
    },
    optionText: {
        fontSize: 18,
        color: Colors.text,
        fontWeight: '600',
    },
    optionTextSelected: {
        color: 'white',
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
