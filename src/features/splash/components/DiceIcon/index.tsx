import React from "react";
import { View } from "react-native";
import { styles } from "./styles";

export default function DiceIcon() {
    return (
        <View style={styles.diceContainer}>
            <View style={styles.diceFaceTop} />
            <View style={styles.diceFaceLeft} />
            <View style={styles.diceFaceRight} />

            <View style={[styles.diceDot, { top: 22, left: 44 }]} />
            <View style={[styles.diceDot, { top: 33, left: 33 }]} />
            <View style={[styles.diceDot, { top: 33, left: 55 }]} />
        </View>
    )
}