import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

import MyPetCard from "./MyPetCard";

export default function SwipablePetCard(props) {
    const translateX = useSharedValue(0);

    const pan = usePanGesture({
        onBegin() {

        },
        onUpdate(options) {
            translateX.value = Math.max(
                -150,
                Math.min(0, options.translationX)
            );
        },
        onFinalize() {
            translateX.value = withSpring(0, { duration: 800 });
        }
    });

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [{ translateX: translateX.value }]
        };
    })

    return (
        <GestureDetector gesture={pan}>
            <MyPetCard {...props} style={animatedStyle} />
        </GestureDetector>
    );
}