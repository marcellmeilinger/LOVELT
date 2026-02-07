import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, SafeAreaView } from 'react-native';
import { Link } from 'expo-router';
import { Colors } from '@/constants/Colors';
import { mockMatches, Match } from '@/data/mockMatches';

export default function MatchesScreen() {
    const newMatches = mockMatches.filter((m) => m.isNew);
    const messages = mockMatches.filter((m) => !m.isNew);

    const renderNewMatch = ({ item }: { item: Match }) => (
        <Link href={`/chat/${item.id}` as any} asChild>
            <TouchableOpacity style={styles.newMatchItem}>
                <Image source={{ uri: item.image }} style={styles.newMatchImage} />
                <Text style={styles.newMatchName}>{item.name}</Text>
            </TouchableOpacity>
        </Link>
    );

    const renderMessage = ({ item }: { item: Match }) => (
        <Link href={`/chat/${item.id}` as any} asChild>
            <TouchableOpacity style={styles.messageItem}>
                <Image source={{ uri: item.image }} style={styles.messageImage} />
                <View style={styles.messageContent}>
                    <Text style={styles.messageName}>{item.name}</Text>
                    <Text style={styles.messageText}>{item.lastMessage}</Text>
                </View>
            </TouchableOpacity>
        </Link>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.headerTitle}>Matches</Text>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>New Matches</Text>
                    <FlatList
                        horizontal
                        data={newMatches}
                        renderItem={renderNewMatch}
                        keyExtractor={(item) => item.id}
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.newMatchesList}
                    />
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Messages</Text>
                    <FlatList
                        data={messages}
                        renderItem={renderMessage}
                        keyExtractor={(item) => item.id}
                        contentContainerStyle={styles.messagesList}
                    />
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    content: {
        flex: 1,
        padding: 20,
    },
    headerTitle: {
        fontSize: 34,
        fontWeight: 'bold',
        color: Colors.primary,
        marginBottom: 20,
    },
    section: {
        marginBottom: 25,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: Colors.text,
        marginBottom: 15,
    },
    newMatchesList: {
        paddingRight: 20,
    },
    newMatchItem: {
        marginRight: 15,
        alignItems: 'center',
    },
    newMatchImage: {
        width: 70,
        height: 70,
        borderRadius: 35,
        borderWidth: 2,
        borderColor: Colors.primary,
        marginBottom: 5,
    },
    newMatchName: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.textSecondary,
    },
    messagesList: {
        paddingBottom: 20,
    },
    messageItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border,
    },
    messageImage: {
        width: 60,
        height: 60,
        borderRadius: 30,
        marginRight: 15,
    },
    messageContent: {
        flex: 1,
    },
    messageName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: Colors.text,
        marginBottom: 4,
    },
    messageText: {
        fontSize: 14,
        color: Colors.textSecondary,
    },
});
