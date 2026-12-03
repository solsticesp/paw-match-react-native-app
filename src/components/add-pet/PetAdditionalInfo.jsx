import {
    View,
    Text,
    TextInput,
    Pressable,
    StyleSheet
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius, spacing } from "../../styles/theme";

export default function PetAdditionalInfo({
    form,
    updateField,
    onUseLocation,
}) {
    return (
        <>
            <Text style={styles.sectionTitle}>
                Additional Information
            </Text>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>Location</Text>

                <TextInput
                    style={styles.input}
                    placeholder="City or town"
                    placeholderTextColor="#777D74"
                    value={form.location}
                    onChangeText={(value) =>
                        updateField("location", value)
                    }
                />

                <Pressable
                    style={styles.locationButton}
                    onPress={onUseLocation}
                >
                    <Ionicons
                        name="navigate-outline"
                        size={17}
                        color={colors.primary}
                    />

                    <Text style={styles.locationButtonText}>
                        Use my location
                    </Text>
                </Pressable>
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>About the Pet</Text>

                <TextInput
                    style={[styles.input, styles.textArea]}
                    placeholder="Tell us about your pet's personality, habits and needs..."
                    value={form.description}
                    onChangeText={(value) =>
                        updateField("description", value)
                    }
                    placeholderTextColor="#777D74"
                    multiline
                    numberOfLines={5}
                    textAlignVertical="top"
                />
            </View>
        </>
    );
}

const styles = StyleSheet.create({
    sectionTitle: {
        fontSize: 16,
        fontWeight: "800",
        color: colors.text,
        marginBottom: spacing.md,
        marginTop: spacing.sm,
    },
    inputGroup: {
        marginBottom: spacing.md,
    },
    label: {
        fontSize: 13,
        fontWeight: "700",
        color: colors.text,
        marginBottom: spacing.sm,
    },
    input: {
        minHeight: 48,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: radius.md,
        backgroundColor: colors.surface,
        paddingHorizontal: 14,
        color: colors.text,
        fontSize: 14,
    },
    textArea: {
        minHeight: 120,
        paddingTop: 14,
    },
    locationButton: {
        flexDirection: "row",
        alignItems: "center",
        alignSelf: "flex-start",
        gap: 7,
        marginTop: 8,
        marginBottom: 5,
        paddingVertical: 5,
    },

    locationButtonText: {
        fontSize: 13,
        fontWeight: "600",
        color: colors.primary,
    },
});