import { View, Text, StyleSheet } from "react-native";
import { BorderRadius, colors, FontSizes, Spacing } from "@/constant/theme";

export function SkillBar({ name, level }: { name: string; level: number }) {
  const pct = Math.min((level / 20) * 100, 100);
  return (
    <View style={styles.skill}>
      <View style={styles.header}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.level}>
          {level.toFixed(2)} ({pct.toFixed(0)}%)
        </Text>
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${pct}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  skill: { gap: Spacing.one },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  name: { fontSize: FontSizes.xsmall, color: colors.text, fontWeight: "500" },
  level: { fontSize: FontSizes.xsmall, color: colors.textMuted },
  track: {
    height: 6,
    backgroundColor: colors.backgroundDark,
    borderRadius: BorderRadius.small,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    backgroundColor: colors.primary,
  },
});
