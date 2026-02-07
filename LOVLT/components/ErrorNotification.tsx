import React, { useEffect } from 'react';
import { Text, StyleSheet, TouchableOpacity, StyleProp, ViewStyle } from 'react-native';
import Animated, { FadeInUp, FadeOutUp } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';

interface ErrorNotificationProps {
    message: string;
    onDismiss?: () => void;
    style?: StyleProp<ViewStyle>;
}

export default function ErrorNotification({ message, onDismiss, style }: ErrorNotificationProps) {
    if (!message) return null;

    return (
        <Animated.View
            entering={FadeInUp.springify().damping(15)}
            exiting={FadeOutUp}
            style={[styles.container, style]}
        >
            <Ionicons name="alert-circle" size={24} color="#fff" style={styles.icon} />
            <Text style={styles.text}>{message}</Text>
            {onDismiss && (
                <TouchableOpacity onPress={onDismiss}>
                    <Ionicons name="close" size={20} color="#fff" style={{ opacity: 0.8 }} />
                </TouchableOpacity>
            )}
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#FF3B30', // iOS System Red
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        borderRadius: 12,
        marginVertical: 10,
        marginHorizontal: 20,
        shadowColor: '#FF3B30',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    icon: {
        marginRight: 10,
    },
    text: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '600',
        flex: 1,
    },
});
