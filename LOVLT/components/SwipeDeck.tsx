import React, { useState } from 'react';
import { View, StyleSheet, Dimensions, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { GestureDetector, Gesture, GestureHandlerRootView } from 'react-native-gesture-handler';
import MatchModal from './MatchModal';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSpring,
    runOnJS,
    interpolate,
    Extrapolation,
    withTiming,
} from 'react-native-reanimated';
import Card from './Card';
import { User } from '@/data/mockUsers';
import { Colors } from '@/constants/Colors';

const { width, height } = Dimensions.get('window');
const SWIPE_THRESHOLD = width * 0.25;

interface SwipeDeckProps {
    users: User[];
}

export default function SwipeDeck({ users }: SwipeDeckProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [matchModalVisible, setMatchModalVisible] = useState(false);
    const [lastSwipedUser, setLastSwipedUser] = useState<User | null>(null);

    const router = useRouter();

    const translateX = useSharedValue(0);
    const translateY = useSharedValue(0);

    const nextCardScale = useSharedValue(0.9);

    const handleNextCard = () => {
        setCurrentIndex((prev) => prev + 1);
        translateX.value = 0;
        translateY.value = 0;
        nextCardScale.value = 0.9;
    };

    const onSwipeComplete = (direction: number, user: User) => {
        if (direction > 0) {
            // Swiped Right - Simulate Match (50% chance)
            const isMatch = Math.random() > 0.5;
            if (isMatch) {
                setLastSwipedUser(user);
                setMatchModalVisible(true);
            }
        }
        handleNextCard();
    };

    const handleChat = () => {
        setMatchModalVisible(false);
        // Navigate to chat (placeholder ID for now)
        if (lastSwipedUser) {
            router.push(`/chat/${lastSwipedUser.id}` as any);
        }
    };

    const pan = Gesture.Pan()
        .onChange((event) => {
            translateX.value = event.translationX;
            translateY.value = event.translationY;

            // Animate the next card scale based on swipe distance
            const distance = Math.abs(event.translationX);
            const scale = interpolate(distance, [0, width / 2], [0.9, 1], Extrapolation.CLAMP);
            nextCardScale.value = scale;
        })
        .onFinalize((event) => {
            // Check if swiped far enough
            if (Math.abs(event.translationX) > SWIPE_THRESHOLD) {
                // Swipe out
                const direction = Math.sign(event.translationX);
                const user = users[currentIndex];

                translateX.value = withTiming(direction * width * 1.5, { duration: 200 }, () => {
                    runOnJS(onSwipeComplete)(direction, user);
                });
            } else {
                // Spring back
                translateX.value = withSpring(0);
                translateY.value = withSpring(0);
                nextCardScale.value = withSpring(0.9);
            }
        });

    const animatedCardStyle = useAnimatedStyle(() => {
        const rotate = interpolate(
            translateX.value,
            [-width / 2, 0, width / 2],
            [-10, 0, 10], // Rotate in degrees
            Extrapolation.CLAMP
        );

        return {
            transform: [
                { translateX: translateX.value },
                { translateY: translateY.value },
                { rotate: `${rotate}deg` },
            ],
        };
    });

    const nextCardStyle = useAnimatedStyle(() => {
        return {
            transform: [{ scale: nextCardScale.value }],
            opacity: nextCardScale.value,
        };
    });

    if (currentIndex >= users.length) {
        return (
            <View style={styles.container}>
                <Text style={styles.text}>No more users!</Text>
            </View>
        );
    }

    return (
        <GestureHandlerRootView style={styles.container}>
            {/* Next Card (Behind) */}
            {currentIndex + 1 < users.length && (
                <Animated.View style={[styles.cardContainer, nextCardStyle]}>
                    <Card user={users[currentIndex + 1]} />
                </Animated.View>
            )}

            {/* Top Card */}
            <GestureDetector gesture={pan}>
                <Animated.View style={[styles.cardContainer, animatedCardStyle]}>
                    <Card user={users[currentIndex]} />
                </Animated.View>
            </GestureDetector>

            <MatchModal
                visible={matchModalVisible}
                matchedUser={lastSwipedUser}
                onClose={() => setMatchModalVisible(false)}
                onChat={handleChat}
            />
        </GestureHandlerRootView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    cardContainer: {
        position: 'absolute',
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        fontSize: 20,
        fontWeight: 'bold',
        color: Colors.textSecondary,
    },
});
