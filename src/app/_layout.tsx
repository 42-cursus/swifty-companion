import { Slot } from "expo-router";
import { useFonts } from "expo-font";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function RootLayout() {
  const [loaded] = useFonts({
    Worldstar: require("@/assets/fonts/Worldstar.ttf"),
    AppleGaramond: require("@/assets/fonts/AppleGaramond-Bold.ttf"),
  });

  if (!loaded) return null;

  return (
    <SafeAreaProvider>
      <Slot />
    </SafeAreaProvider>
  );
}
