
import { StyleSheet } from "react-native";
import { colors, spacing, radius } from "./theme";

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    content: {
        padding: spacing.md,
        paddingBottom: 30,
    },
    subtitle: {
        fontSize: 14,
        color: colors.textMuted,
        marginBottom: spacing.lg,
    },
});
