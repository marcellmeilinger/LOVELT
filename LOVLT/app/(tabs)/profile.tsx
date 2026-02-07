import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { currentUser } from '@/data/mockProfile';
import { useAuth } from '@/context/AuthContext';

export default function ProfileScreen() {
    const { signOut } = useAuth();
    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>

                {/* Profile Header */}
                <View style={styles.header}>
                    <View style={styles.imageContainer}>
                        <Image source={{ uri: currentUser.image }} style={styles.profileImage} />
                        <View style={styles.editBadge}>
                            <Ionicons name="pencil" size={16} color="white" />
                        </View>
                    </View>
                    <Text style={styles.name}>
                        {currentUser.name}, {currentUser.age}
                    </Text>
                    <Text style={styles.bio}>{currentUser.job} at {currentUser.company}</Text>
                </View>

                {/* Action Buttons */}
                <View style={styles.actionRow}>
                    <TouchableOpacity style={styles.actionButton}>
                        <View style={[styles.iconCircle, { backgroundColor: Colors.cardBackground }]}>
                            <Ionicons name="settings" size={24} color={Colors.textSecondary} />
                        </View>
                        <Text style={styles.actionText}>Settings</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.actionButton}>
                        <View style={[styles.iconCircle, { backgroundColor: Colors.inputBackground }]}>
                            <Ionicons name="camera" size={30} color={Colors.primary} />
                        </View>
                        <Text style={styles.actionText}>Add Media</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.actionButton}>
                        <View style={[styles.iconCircle, { backgroundColor: Colors.cardBackground }]}>
                            <Ionicons name="shield-checkmark" size={24} color={Colors.textSecondary} />
                        </View>
                        <Text style={styles.actionText}>Safety</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.actionButton} onPress={signOut}>
                        <View style={[styles.iconCircle, { backgroundColor: Colors.error + '20' }]}>
                            <Ionicons name="log-out" size={24} color={Colors.error} />
                        </View>
                        <Text style={[styles.actionText, { color: Colors.error }]}>Sign Out</Text>
                    </TouchableOpacity>
                </View>

                {/* Premium Banner */}
                <View style={styles.premiumCard}>
                    <View>
                        <Text style={styles.premiumTitle}>LOVLT Gold</Text>
                        <Text style={styles.premiumSubtitle}>See who likes you & more!</Text>
                    </View>
                    <TouchableOpacity style={styles.premiumButton}>
                        <Text style={styles.premiumButtonText}>GET GOLD</Text>
                    </TouchableOpacity>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    scrollContent: {
        alignItems: 'center',
        paddingVertical: 30,
    },
    header: {
        alignItems: 'center',
        marginBottom: 30,
    },
    imageContainer: {
        marginBottom: 15,
        position: 'relative',
    },
    profileImage: {
        width: 150,
        height: 150,
        borderRadius: 75,
        borderWidth: 4,
        borderColor: Colors.border,
    },
    editBadge: {
        position: 'absolute',
        bottom: 5,
        right: 5,
        backgroundColor: Colors.primary,
        padding: 8,
        borderRadius: 20,
        borderWidth: 3,
        borderColor: Colors.background,
    },
    name: {
        fontSize: 28,
        fontWeight: 'bold',
        color: Colors.text,
        marginBottom: 5,
    },
    bio: {
        fontSize: 16,
        color: Colors.textSecondary,
    },
    actionRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
        marginBottom: 30,
        paddingHorizontal: 20,
    },
    actionButton: {
        alignItems: 'center',
    },
    iconCircle: {
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 2,
    },
    actionText: {
        color: Colors.textSecondary,
        fontSize: 14,
        fontWeight: '600',
    },
    premiumCard: {
        width: '90%',
        backgroundColor: Colors.cardBackground,
        borderRadius: 15,
        padding: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 6,
        borderWidth: 1,
        borderColor: Colors.primary,
    },
    premiumTitle: {
        color: Colors.primary,
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    premiumSubtitle: {
        color: Colors.text,
        fontSize: 14,
    },
    premiumButton: {
        backgroundColor: Colors.text,
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 25,
    },
    premiumButtonText: {
        color: Colors.background,
        fontWeight: 'bold',
        fontSize: 14,
    },
});
