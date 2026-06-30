import { ScrollView, StyleSheet } from "react-native";
import { Spacing } from "@/constant/theme";
import type { User } from "@/types/user";
import {
  DetailRow,
  ProfileHeader,
  Projects,
  Section,
  SkillBar,
} from "./profile";

export function Profile({ user }: { user: User }) {
  const mainCursus =
    user.cursus_users.find((c) => c.cursus.kind === "main") ??
    user.cursus_users[0];

  return (
    <ScrollView contentContainerStyle={styles.scroll}>
      <ProfileHeader user={user} />

      <Section title="Details">
        <DetailRow
          label="Campus"
          value={
            user.campus[0]
              ? `${user.campus[0].name}, ${user.campus[0].country ?? ""}`
              : "unknown"
          }
        />
        <DetailRow
          label="Promo"
          value={
            user.pool_month && user.pool_year
              ? `${user.pool_month.charAt(0).toUpperCase() + user.pool_month.slice(1)} ${user.pool_year}`
              : "unknown"
          }
        />
        <DetailRow label="Email" value={user.email} />
        <DetailRow label="Location" value={user.location ?? "unavailable"} />
        <DetailRow label="Wallet" value={`${user.wallet} ₳`} />
        <DetailRow
          label="Evaluation points"
          value={String(user.correction_point)}
        />
      </Section>

      <Projects user={user} />

      {mainCursus?.skills && mainCursus.skills.length > 0 && (
        <Section title="Skills">
          {mainCursus.skills.map((skill) => (
            <SkillBar key={skill.id} name={skill.name} level={skill.level} />
          ))}
        </Section>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    padding: Spacing.three,
    gap: Spacing.three,
  },
});
