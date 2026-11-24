import {
    View,
    Text,
    TextInput,
    Pressable,
    StyleSheet
} from "react-native";
import { colors, radius, spacing } from "../../styles/theme";

export default function PetBasicInfo({
    form,
    categories,
    updateField,
}) {
    return (
        <>
            <Text style={styles.sectionTitle}>
                Basic Information
            </Text>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>Pet Name</Text>

                <TextInput
                    style={styles.input}
                    value={form.name}
                    placeholder="Enter pet name"
                    placeholderTextColor="#777D74"
                    onChangeText={(value) =>
                        updateField("name", value)
                    }
                />
            </View>

            <View style={styles.row}>
                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Species</Text>

                    <View style={styles.optionRow}>
                        {categories.map((item) => (
                            <Pressable
                                key={item.id}
                                style={[
                                    styles.optionChip,
                                    form.species === item.id &&
                                    styles.selectedOptionChip,
                                ]}
                                onPress={() =>
                                    updateField("species", item.id)
                                }
                            >
                                <Text
                                    style={[
                                        styles.optionText,
                                        form.species === item.id &&
                                        styles.selectedOptionText,
                                    ]}
                                >
                                    {item.name}
                                </Text>
                            </Pressable>
                        ))}
                    </View>
                </View>

                <View style={styles.halfInput}>
                    <Text style={styles.label}>Age</Text>

                    <TextInput
                        style={styles.input}
                        value={form.age}
                        placeholder="e.g. 2 years"
                        placeholderTextColor="#777D74"
                        onChangeText={(value) =>
                            updateField("age", value)
                        }
                        keyboardType="numeric"
                    />
                </View>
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
    row: {
        flexDirection: "row",
        gap: spacing.md,
        marginBottom: spacing.md,
    },
    halfInput: {
        flex: 1,
    },
    optionRow: {
        flexDirection: "row",
        gap: spacing.xs,
        flexWrap: "wrap",
    },
    optionChip: {
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: radius.pill,
        paddingHorizontal: 14,
        paddingVertical: 11,
    },
    optionText: {
        fontSize: 12,
        fontWeight: "600",
        color: colors.textMuted,
    },
    selectedOptionChip: {
        backgroundColor: colors.primary,
        borderColor: colors.primaryDark,
    },
    selectedOptionText: {
        color: colors.surface,
    },
});

