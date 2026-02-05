import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Modal, Image, TouchableOpacity, Dimensions } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, withDelay } from 'react-native-reanimated';
import { Colors } from '@/constants/Colors';
import { User } from '@/data/mockUsers';
import { currentUser } from '@/data/mockProfile';

const { width } = Dimensions.get('window');

interface MatchModalProps {
    visible: boolean;
    matchedUser: User | null;
    onClose: () => void;
    onChat: () => void;
}

export default function MatchModal({ visible, matchedUser, onClose, onChat }: MatchModalProps) {
    const scale = useSharedValue(0);
    const rotate = useSharedValue(0);

    useEffect(() => {
        if (visible) {
            scale.value = withSpring(1);
            rotate.value = withDelay(200, withSpring(10)); // Slight tilt
        } else {
            scale.value = 0;
            rotate.value = 0;
        }
    }, [visible]);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [{ scale: scale.value }, { rotate: `${rotate.value}deg` }],
        };
    });

    if (!matchedUser) return null;

    return (
        <Modal visible={visible} transparent animationType="fade">
            <View style={styles.container}>
                <View style={styles.content}>
                    <Animated.Text style={[styles.title, animatedStyle]}>It's a Match!</Animated.Text>
                    <Text style={styles.subtitle}>You and {matchedUser.name} liked each other.</Text>

                    <View style={styles.avatars}>
                        <Image source={{ uri: currentUser.image }} style={[styles.avatar, styles.leftAvatar]} />
                        <Image source={{ uri: matchedUser.image }} style={[styles.avatar, styles.rightAvatar]} />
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
        backgroundColor: 'rgba(0,0,0,0.85)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        width: '100%',
        alignItems: 'center',
        padding: 20,
    },
    title: {
        fontSize: 40,
        fontWeight: 'bold',
        color: '#00FA9A', // Spring Green
        fontStyle: 'italic',
        marginBottom: 10,
        textShadowColor: 'rgba(0, 0, 0, 0.75)',
        textShadowOffset: { width: -1, height: 1 },
        textShadowRadius: 10,
    },
    subtitle: {
        color: Colors.white,
        fontSize: 16,
        marginBottom: 40,
    },
    avatars: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 50,
    },
    avatar: {
        width: width * 0.35,
        height: width * 0.35,
        borderRadius: width * 0.175,
        borderWidth: 4,
        borderColor: Colors.white,
    },
    leftAvatar: {
        marginRight: -20,
        zIndex: 1,
    },
    rightAvatar: {
        marginLeft: -20,
    },
    chatButton: {
        backgroundColor: Colors.primary,
        width: '80%',
        padding: 15,
        borderRadius: 30,
        alignItems: 'center',
        marginBottom: 15,
    },
    chatButtonText: {
        color: Colors.white,
        fontWeight: 'bold',
        fontSize: 16,
    },
    keepSwipingButton: {
        padding: 15,
    },
    keepSwipingText: {
        color: Colors.white,
        fontSize: 16,
        fontWeight: '600',
    },
});
