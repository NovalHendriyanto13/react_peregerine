import { Dimensions } from "react-native";

const { width, height } = Dimensions.get("window");

export const NUM_STARS = 55;

export const stars = Array.from({ length: NUM_STARS }, (_, i) => ({
    id: i,
    x: Math.random() * width,
    y: Math.random() * height,
    size: Math.random() > 0.8 ? 3 : 2,
    delay: Math.random() * 4000,
    duration: 2500 + Math.random() * 3000,
    baseOpacity: 0.1 + Math.random() * 0.5,
}));