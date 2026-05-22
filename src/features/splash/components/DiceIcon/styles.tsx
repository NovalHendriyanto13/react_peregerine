import { StyleSheet } from "react-native";
import { COLORS } from "../../constants/color";

export const styles = StyleSheet.create({
    diceContainer: {
        width: 96,
        height: 96,
        position: 'relative',
        alignItems: 'center',
        justifyContent: 'center',
    },
    diceFaceTop: {
        position: 'absolute',
        width: 64,
        height: 64,
        backgroundColor: COLORS.PURPLE_ACCENT,
        transform: [{ rotate: '45deg' }],
        borderRadius: 6,
        top: 4,
    },
    diceFaceLeft: {
        position: 'absolute',
        width: 36,
        height: 36,
        backgroundColor: COLORS.PURPLE_MID,
        transform: [{ rotate: '45deg' }],
        borderRadius: 4,
        bottom: 6,
        left: 6,
    },
    diceFaceRight: {
        position: 'absolute',
        width: 36,
        height: 36,
        backgroundColor: '#6d28d9',
        transform: [{ rotate: '45deg' }],
        borderRadius: 4,
        bottom: 6,
        right: 6,
    },
    diceDot: {
        position: 'absolute',
        width: 9,
        height: 9,
        borderRadius: 99,
        backgroundColor: COLORS.PURPLE_TEXT,
        opacity: 0.9,
        zIndex: 10,
    },
})