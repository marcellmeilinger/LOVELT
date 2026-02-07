import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useOnboarding } from '../../context/OnboardingContext';
import { Colors } from '../../constants/Colors';
import { Ionicons } from '@expo/vector-icons';

export default function CommunicationStep() {
    const router = useRouter();
    const { data, updateData } = useOnboarding();
    const [style, setStyle] = useState(data.communicationStyle);

    const handleNext = () => {
        if (style) {
            updateData({ communicationStyle: style });
            router.push('/onboarding/step10_media');
        }
    };

    const Option = ({ label, value, description }: any) => (
        <TouchableOpacity
            style={[styles.option, style === value && styles.optionSelected]}
            onPress={() => setStyle(value)}
        >
            <Text style={[styles.optionTitle, style === value && styles.optionTextSelected]}>{label}</Text>
            <Text style={[styles.optionDesc, style === value && styles.optionTextSelected]}>{description}</Text>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors.text} />
                </TouchableOpacity>

                <Text style={styles.stepTitle}>Communication Style</Text>
                <Text style={styles.subtitle}>How do you like to chat?</Text>

                <Option
                    label="Deep"
                    value="deep"
                    description="I love meaningful conversations about life and universe."
                />
                <Option
                    label="Humorous"
                    value="humorous"
                    description="Memes, jokes, and banter are my love language."
                />
                <Option
                    label="Spontaneous"
                    value="spontaneous"
                    description="Quick replies, random topics, let's go with the flow."
                />
                <Option
                    label="Thoughtful"
                    value="thoughtful"
                    description="I take my time to write perfect responses."
                />

            </ScrollView>

            <TouchableOpacity
                style={[styles.nextButton, !style && styles.nextButtonDisabled]}
                onPress={handleNext}
                disabled={!style}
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
        borderWidth: 1,
        borderColor: Colors.border,
    },
    optionSelected: {
        borderColor: Colors.primary,
        backgroundColor: 'rgba(230, 165, 126, 0.1)',
    },
    optionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: Colors.text,
        marginBottom: 5,
    },
    optionDesc: {
        fontSize: 14,
        color: Colors.textSecondary,
    },
    optionTextSelected: {
        color: Colors.primary,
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
