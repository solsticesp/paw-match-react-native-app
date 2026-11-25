
import React from "react";
import {
    StyleSheet,
    Text,
    Pressable,
} from "react-native";

import Swipeable from "react-native-gesture-handler/ReanimatedSwipeable";
import Animated, {
    useAnimatedStyle,
    useSharedValue,
} from "react-native-reanimated";

import { Ionicons } from "@expo/vector-icons";

import MyPetCard from "./MyPetCard";
import { colors, radius } from "../styles/theme";

export default function SwipeableCard({
    pet,
    onEdit,
    onDelete,
    ...props
}) {
    function RightAction({ translation }) {
        const width = useSharedValue(0);

        const onLayout = (e) => {
            width.value = e.nativeEvent.layout.width;
        };

        const styleAnimation = useAnimatedStyle(() => ({
            transform: [
                {
                    translateX:
                        Math.max(translation.value, -width.value) +
                        width.value,
                },
            ],
        }));

        return (
            <Animated.View
                onLayout={onLayout}
                style={[styles.rightActions, styleAnimation]}
            >
                <Pressable
                    style={styles.editButton}
                    onPress={() => onEdit(pet.id)}
                >
                    <Ionicons
                        name="create-outline"
                        size={22}
                        color={colors.primary}
                    />
                    <Text style={styles.editText}>Edit</Text>
                </Pressable>

                <Pressable
                    style={styles.deleteButton}
                    onPress={() => onDelete(pet.id)}
                >
                    <Ionicons
                        name="trash-outline"
                        size={22}
                        color={colors.danger}
                    />
                    <Text style={styles.deleteText}>Delete</Text>
                </Pressable>
            </Animated.View>
        );
    }

    return (
        <Swipeable
            containerStyle={styles.swipeable}
            friction={2}
            enableTrackpadTwoFingerGesture
            rightThreshold={60}
            renderRightActions={(_progress, translation) => (
                <RightAction translation={translation} />
            )}
        >
            <MyPetCard
                {...props}
                pet={pet}
                onPress={() => props.onPress(pet.id)}
            />
        </Swipeable>
    );
}

const styles = StyleSheet.create({
    rightActions: {
        flexDirection: "row",
        alignItems: "stretch",
    },

    editButton: {
        width: 75,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#E8F0FA",
        borderWidth: 1,
        borderColor: "#C5D8EF",
        borderRadius: radius.lg,
        gap: 5,
    },

    deleteButton: {
        width: 75,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#FCEBE9",
        borderWidth: 1,
        borderColor: "#F2C9C4",
        borderRadius: radius.lg,
        gap: 5,
    },

    editText: {
        color: colors.primary,
    },

    deleteText: {
        color: colors.danger,
    },
});
