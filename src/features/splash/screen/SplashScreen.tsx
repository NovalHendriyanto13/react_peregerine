import React from "react";
import {
    View,
    Text,
    Animated,
    TouchableOpacity,
    StatusBar,
    StyleSheet,
} from "react-native";

import { LinearGradient } from 'expo-linear-gradient';

import DiceIcon from "../components/DiceIcon";
import Star from "../components/Star";

import { stars } from "../constants/star";

import { useFloatingAnimation } from "../hooks/useFloatingAnimation";

import { styles } from "../styles/splash.styles";

type Props = {
    onBeginQuest: () => void;
    onContinue: () => void;
};

export default function SplashScreen({
    onBeginQuest,
    onContinue,
}: Props) {
    const { floatAnim, rotate, shadowAnim } = useFloatingAnimation();

    return (
        <View style={styles.container}>
            <StatusBar
                barStyle="light-content"
                backgroundColor="#0d0a1a"
            />

            <View style={StyleSheet.absoluteFill}>
                {stars.map((star) => (
                    <Star key={star.id} {...star} />
                ))}
            </View>

            <Animated.View
                style={{
                    transform: [
                        { translateY: floatAnim },
                        { rotate },
                    ],
                }}
            >
                <DiceIcon />
            </Animated.View>

            <Text style={styles.title}>
                ROLL QUEST
            </Text>

            <TouchableOpacity onPress={onBeginQuest}>
                <LinearGradient
                colors={['#7c3aed', '#5b21b6']}
                style={styles.primaryButton}
                >
                <Text style={styles.primaryButtonText}>
                    BEGIN QUEST
                </Text>
                </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.secondaryButton}
                onPress={onContinue}
            >
                <Text style={styles.secondaryButtonText}>
                CONTINUE JOURNEY
                </Text>
            </TouchableOpacity>
            
        </View>
    )
}