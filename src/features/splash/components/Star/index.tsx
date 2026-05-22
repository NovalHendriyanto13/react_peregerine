import React, { useEffect, useRef } from "react";
import { Animated } from "react-native";
import { styles } from "./styles";

type Props = {
    x: number;
    y: number;
    size: number;
    delay: number;
    duration: number;
    baseOpacity: number;
};

export default function Star({
    x,
    y,
    size,
    delay,
    duration,
    baseOpacity,
}: Props) {
    const opacity = useRef(
        new Animated.Value(baseOpacity * 0.3)
    ).current;

    useEffect(() => {
        const anim = Animated.loop(
            Animated.sequence([
                Animated.delay(delay),
                Animated.timing(opacity, {
                    toValue: baseOpacity,
                    duration: duration /2,
                    useNativeDriver: true,
                }),
                Animated.timing(opacity, {
                    toValue: baseOpacity * 0.2,
                    duration: duration / 2,
                    useNativeDriver: true,
                })
            ])
        );

        anim.start();

        return () => anim.stop();
    }, []);

    return (
        <Animated.View
            style={[
                styles.star,
                {
                    left: x,
                    top: y,
                    width: size,
                    height: size,
                    opacity,
                }
            ]}
        />
    );
}