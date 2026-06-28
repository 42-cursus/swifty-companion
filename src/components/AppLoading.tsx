import { colors, Spacing } from "@/constant/theme";
import { StyleSheet, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ThemedText } from "./ThemedText";

type AppLoadingProps = {
  text?: string;
};

export default function AppLoading({ text = "Loading" }: AppLoadingProps) {
  return (
    <SafeAreaView style={styles.container}>
      <ActivityIndicator size="large" />
      <ThemedText variant={"body"}>{text}</ThemedText>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: Spacing.two,
    padding: Spacing.four,
    backgroundColor: colors.background,
  },
});
