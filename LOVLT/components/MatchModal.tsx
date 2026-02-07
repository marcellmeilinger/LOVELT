import React from 'react';
import { View, Text, StyleSheet, Modal, Image, TouchableOpacity, Dimensions } from 'react-native';
import { Colors } from '@/constants/Colors';
import { User } from '@/data/mockUsers';

const { width } = Dimensions.get('window');

interface MatchModalProps {
    visible: boolean;
    matchedUser: User | null;
    onClose: () => void;
    onChat: () => void;
}

export default function MatchModal({ visible, matchedUser, onClose, onChat }: MatchModalProps) {
    if (!matchedUser) return null;

    return (
        <Modal visible={visible} transparent animationType="slide">
            <View style={styles.container}>
                <View style={styles.content}>
                    <Text style={styles.title}>It's a Match!</Text>
                    <Text style={styles.subtitle}>You and {matchedUser.name} liked each other.</Text>

                    <View style={styles.imagesContainer}>
                        {/* Placeholder for Current User Image - Ideally pass this in */}
                        <Image source={{ uri: 'https://i.pravatar.cc/150?u=me' }} style={styles.image} />
                        <Image source={{ uri: matchedUser.image }} style={styles.image} />
                    </View>

                    <TouchableOpacity style={styles.chatButton} onPress={onChat}>
                        <Text style={styles.chatButtonText}>Send a Message</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.keepSwipingButton} onPress={onClose}>
                        <Text style={styles.keepSwipingText}>Keep Swiping</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.8)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        width: width * 0.85,
        padding: 20,
        backgroundColor: Colors.cardBackground,
        borderRadius: 20,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colors.primary,
    },
    title: {
        fontSize: 36,
        fontWeight: 'bold',
        color: Colors.primary, // Rose Gold
        marginBottom: 10,
        fontStyle: 'italic',
    },
    subtitle: {
        fontSize: 16,
        color: Colors.text,
        marginBottom: 30,
        textAlign: 'center',
    },
    imagesContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 40,
    },
    image: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderWidth: 3,
        borderColor: Colors.white,
        marginHorizontal: -15, // Overlap
    },
    chatButton: {
        backgroundColor: Colors.primary,
        paddingVertical: 15,
        paddingHorizontal: 40,
        borderRadius: 30,
        marginBottom: 15,
        width: '100%',
        alignItems: 'center',
    },
    chatButtonText: {
        color: Colors.background,
        fontSize: 18,
        fontWeight: 'bold',
    },
    keepSwipingButton: {
        paddingVertical: 15,
        width: '100%',
        alignItems: 'center',
    },
    keepSwipingText: {
        color: Colors.textSecondary,
        fontSize: 16,
        fontWeight: '600',
    },
});
