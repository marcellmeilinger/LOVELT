import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Colors } from '@/constants/Colors';
import SwipeDeck from '@/components/SwipeDeck';
import { mockUsers } from '@/data/mockUsers';

export default function DiscoverScreen() {
    return (
        <View style={styles.container}>
            <SwipeDeck users={mockUsers} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
});
