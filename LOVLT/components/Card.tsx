import React from 'react';
import { View, Text, Image, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { User } from '@/data/mockUsers';
import { Colors } from '@/constants/Colors';

const { width, height } = Dimensions.get('window');

interface CardProps {
    user: User;
}

export default function Card({ user }: CardProps) {
    return (
        <View style={styles.card}>
            <Image source={{ uri: user.image }} style={styles.image} />
            <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.8)']}
                style={styles.gradient}>
                <View style={styles.infoContainer}>
                    <Text style={styles.name}>
                        {user.name}, {user.age}
                    </Text>
                    <Text style={styles.bio}>{user.bio}</Text>
                </View>
            </LinearGradient>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        width: width * 0.95,
        height: height * 0.7,
        borderRadius: 20,
        overflow: 'hidden',
        backgroundColor: Colors.white,
        shadowColor: Colors.shadow,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    image: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    gradient: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: '40%',
        justifyContent: 'flex-end',
        padding: 20,
    },
    infoContainer: {
        marginBottom: 20,
    },
    name: {
        color: Colors.white,
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    bio: {
        color: Colors.white,
        fontSize: 16,
        lineHeight: 24,
    },
});
