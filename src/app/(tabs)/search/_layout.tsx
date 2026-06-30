import { Stack } from "expo-router";
import { colors, FontFamily, FontSizes } from "@/constant/theme";

export default function SearchLayout() {
  return (
    <Stack
      screenOptions={{
        headerBackTitle: "Search",
        headerTintColor: colors.primary,
        headerTitleStyle: {
          fontFamily: FontFamily.bold,
          fontSize: FontSizes.medium,
          color: colors.text,
        },
        headerStyle: { backgroundColor: colors.background },
        animation: "slide_from_right",
      }}
    >
      <Stack.Screen name="index" options={{ title: "Search a profile" }} />
    </Stack>
  );
}
