import { useState } from "react";
import { View, Pressable, StyleSheet } from "react-native";
import { colors, Spacing, BorderRadius } from "@/constant/theme";
import type { User } from "@/types/user";
import { Section } from "./Section";
import { ProjectRow } from "./ProjectRow";
import { ThemedText } from "../ThemedText";

type TabId = number; // cursus_id

export function Projects({ user }: { user: User }) {
  const cursuses = user.cursus_users
    .filter((c) =>
      user.projects_users.some((p) => p.cursus_ids.includes(c.cursus_id)),
    )
    .sort((a, b) => (a.cursus.kind === "main" ? -1 : 1));

  const [active, setActive] = useState<TabId>(cursuses[0]?.cursus_id ?? 0);
  const projects = user.projects_users.filter((p) =>
    p.cursus_ids.includes(active),
  );

  if (cursuses.length === 0) return null;
  if (cursuses.length === 1) {
    return (
      <Section title="Projects">
        {projects.map((pu) => (
          <ProjectRow key={pu.id} project={pu} />
        ))}
      </Section>
    );
  }

  return (
    <Section title="Projects">
      <View style={styles.tabBar}>
        {cursuses.map((c) => (
          <Pressable
            key={c.cursus_id}
            onPress={() => setActive(c.cursus_id)}
            style={[styles.tab, active === c.cursus_id && styles.tabActive]}
          >
            <ThemedText
              style={[
                styles.tabLabel,
                active === c.cursus_id && styles.tabLabelActive,
              ]}
              variant={"micro"}
            >
              {c.cursus.name}
            </ThemedText>
          </Pressable>
        ))}
      </View>

      <View style={styles.projects}>
        {projects.map((pu) => (
          <ProjectRow key={pu.id} project={pu} />
        ))}
      </View>
    </Section>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: "row",
    gap: Spacing.one,
    marginBottom: Spacing.two,
  },
  tab: {
    flex: 1,
    paddingVertical: Spacing.one,
    paddingHorizontal: Spacing.two,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: BorderRadius.small,
    backgroundColor: colors.background,
  },
  tabActive: {
    backgroundColor: colors.primary,
  },
  tabLabel: {
    color: colors.textMuted,
  },
  tabLabelActive: {
    color: colors.primaryDark,
  },

  projects: {
    gap: Spacing.two,
  },
});
