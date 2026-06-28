import { View, StyleSheet } from "react-native";
import { ThemedText } from "./ThemedText";
import { AppButton } from "./AppButton";
import { colors, Spacing } from "@/constant/theme";

type AppErrorProps = {
  title?: string;
  error?: string;
  label?: string;
  onPress?: () => void;
};

export default function AppError({
  title = "Something went wrong",
  error,
  label = "Back",
  onPress,
}: AppErrorProps = {}) {
  return (
    <View style={styles.container}>
      <ThemedText style={{ fontWeight: "bold" }} variant={"subtitle"}>
        {title}
      </ThemedText>
      {error && <ThemedText variant={"caption"}>{error}</ThemedText>}

      {onPress && (
        <AppButton
          variant="outline"
          symbol={{
            ios: "arrow.left",
            android: "arrow_back",
          }}
          label={label}
          onPress={onPress}
          style={{ marginTop: Spacing.three }}
        />
      )}
    </View>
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