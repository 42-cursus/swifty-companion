import { Stack, Redirect } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" redirect={true} />
      <Stack.Screen name="login" />
    </Stack>
  );
}
