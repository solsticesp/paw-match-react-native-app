import {
    Text,
    Pressable,
    StyleSheet
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius, spacing } from "../../styles/theme";

export default function PetFormActions({
    isSubmitting,
    isEditing,
    onSubmit,
}) {
    return (
        <Pressable
            style={styles.submitButton}
            onPress={onSubmit}
            disabled={isSubmitting}
        >
            <Text style={styles.submitButtonText}>
                {isSubmitting
                    ? "Saving..."
                    : isEditing
                        ? "Update Pet"
                        : "Publish Pet"}
            </Text>

            <Ionicons
                name="paw"
                size={18}
                color="#FFFFFF"
            />
        </Pressable>
    );
}

const styles = StyleSheet.create({
    submitButton: {
        minHeight: 54,
        backgroundColor: colors.primary,
        borderRadius: radius.pill,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: spacing.sm,
        marginTop: spacing.md,
    },
    submitButtonText: {
        color: colors.surface,
        fontWeight: "700",
        fontSize: 15,
    },
});