import { StyleSheet } from "react-native";
import { COLORS } from "../constants/color";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.PURPLE_DARK,
    alignItems: 'center',
    justifyContent: 'center',
  },

  title: {
    fontSize: 52,
    color: COLORS.PURPLE_LIGHT,
    fontWeight: '900',
    letterSpacing: 6,
  },

  primaryButton: {
    width: 220,
    height: 52,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  primaryButtonText: {
    color: '#fff',
    fontWeight: '700',
  },

  secondaryButton: {
    width: 220,
    height: 46,
    borderWidth: 1,
    borderColor: COLORS.PURPLE_BORDER,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },

  secondaryButtonText: {
    color: COLORS.PURPLE_MUTED,
  },
});