import { View, StyleSheet } from "react-native";
import { colors, Spacing, BorderRadius } from "@/constant/theme";
import { ThemedText } from "../ThemedText";

export function Section({
  title,
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.section}>
      {title && (
        <ThemedText style={styles.title} variant={"title"}>
          {title}
        </ThemedText>
      )}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: Spacing.two,
    padding: Spacing.three,
    backgroundColor: colors.backgroundLight,
    borderRadius: BorderRadius.large,
  },
  title: {
    fontSize: 16,
    color: colors.textMuted,
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: Spacing.one,
    textAlign: "left",
  },
});
