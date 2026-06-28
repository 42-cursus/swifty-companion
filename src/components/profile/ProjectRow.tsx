import { View, Text, StyleSheet } from "react-native";
import { colors, FontFamily, FontSizes, Spacing } from "@/constant/theme";
import type { ProjectUser } from "@/types/user";
import { ThemedText } from "../ThemedText";

export function ProjectRow({ project }: { project: ProjectUser }) {
  const status = projectStatus(project);
  return (
    <View style={styles.row}>
      <View style={{ flex: 1, gap: Spacing.half }}>
        <ThemedText style={styles.name} variant={"body"}>
          {project.project.name}
        </ThemedText>
        <Text style={styles.status}>{status.label}</Text>
      </View>
      {project.final_mark !== null && (
        <Text style={[styles.mark, { color: status.color }]}>
          {project.final_mark}
        </Text>
      )}
    </View>
  );
}

function projectStatus(pu: ProjectUser): { label: string; color: string } {
  if (pu.status === "in_progress") {
    return { label: "In progress", color: colors.textMuted };
  }
  if (pu["validated?"] === false) {
    return { label: "Failed", color: colors.red };
  }
  if (pu["validated?"] === true) {
    return { label: "Passed", color: colors.green };
  }
  return { label: pu.status, color: colors.textMuted };
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: Spacing.one,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.backgroundDark,
  },

  name: { fontWeight: "500" },
  status: { fontSize: FontSizes.xsmall, color: colors.textMuted },
  mark: {
    fontFamily: FontFamily.bold,
    fontSize: FontSizes.medium,
  },
});
