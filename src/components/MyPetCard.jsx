import { View, Text, Image, StyleSheet, Pressable } from "react-native";
// import Animated from "react-native-reanimated";

import { colors, spacing, radius } from "../styles/theme";

export default function MyPetCard({ pet, style, onPress }) {
    return (
        <Pressable
            style={[styles.petCard, style]}
            onPress={onPress}
        >
            <Image
                source={{ uri: pet.image_url }}
                style={styles.petImage}
                resizeMode="cover"
            />

            <View style={styles.petInfo}>
                <View style={styles.petHeader}>
                    <Text style={styles.petName}>
                        {pet.name}
                    </Text>

                    <View style={styles.statusBadge}>
                        <Text style={styles.statusText}>
                            {pet.status}
                        </Text>
                    </View>
                </View>

                <Text style={styles.petMeta}>
                    {pet.age} {pet.age === 1 ? "year" : "years"} • {pet.categories?.name} • {pet.location}
                </Text>
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    petCard: {
        flexDirection: "row",
        backgroundColor: colors.surface,
        borderRadius: radius.lg,
        padding: spacing.sm,
        borderWidth: 1,
        borderColor: colors.border,
        overflow: "hidden",
    },

    petImage: {
        width: 112,
        height: 112,
        borderRadius: radius.md,
        backgroundColor: colors.primaryLight,
    },

    petInfo: {
        flex: 1,
        paddingLeft: spacing.md,
        paddingVertical: spacing.xs,
        gap: 30,
    },

    petHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: spacing.xs,
    },

    petName: {
        fontSize: 17,
        fontWeight: "800",
        color: colors.text,
    },

    statusBadge: {
        backgroundColor: colors.success,
        paddingHorizontal: 9,
        paddingVertical: 5,
        borderRadius: radius.pill,
    },

    statusText: {
        fontSize: 10,
        fontWeight: "700",
        color: colors.primaryDark,
    },

    petMeta: {
        fontSize: 12,
        color: colors.textMuted,
        marginTop: spacing.xs,
    },
});
