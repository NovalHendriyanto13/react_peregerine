import React from "react";
import { Alert } from "react-native";

import SplashScreen from "@/features/splash/screen/SplashScreen";

export default function App() {
  const handleBeginQuest = () => {
    Alert.alert("Begin Quest");
  }

  const handleContinueQuest = () => {
    Alert.alert("Continue Journey");
  }

  return (
    <SplashScreen
      onBeginQuest={handleBeginQuest}
      onContinue={handleContinueQuest}
    />
  )
}