import { View, Text, StyleSheet } from "react-native";
import { Image } from "expo-image";
import { colors, Spacing, BorderRadius, FontSizes } from "@/constant/theme";
import type { User } from "@/types/user";
import { ThemedText } from "../ThemedText";

const AVATAR_SIZE = 128;

export function ProfileHeader({ user }: { user: User }) {
  const mainCursus =
    user.cursus_users.find((c) => c.cursus.kind === "main") ??
    user.cursus_users[0];

  return (
    <View style={styles.header}>
      <Image
        source={user.image?.versions?.medium ?? user.image.link ?? ""}
        alt={`${user.first_name}'s photo`}
        style={styles.avatar}
        contentFit="cover"
        transition={200}
      />

      <View style={{ gap: Spacing.one, flexShrink: 1 }}>
        {mainCursus && (
          <View style={styles.levelBadge}>
            <ThemedText variant={"micro"}>
              {mainCursus.grade} · Level {mainCursus.level.toPrecision(3)}
            </ThemedText>
          </View>
        )}
        <ThemedText variant={"mono"} style={{ color: colors.textMuted }}>
          @{user.login}
        </ThemedText>
        <ThemedText
          style={{
            textAlign: "left",
            fontSize: FontSizes.large,
            flexWrap: "wrap",
          }}
          variant={"title"}
          numberOfLines={2}
        >
          {/*lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec a diam lectus. Sed sit amet ipsum mauris. Maecenas congue ligula ac quam viverra nec consectetur ante hendrerit. Donec et mollis dolor. Praesent et diam eget libero egestas mattis sit amet vitae augue. Nam tincidunt congue enim, ut porta lorem lacinia consectetur. Donec ut libero sed arcu vehicula ultricies a non tortor. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean ut gravida lorem. Ut turpis felis, pulvinar a semper sed, adipiscing id dolor.*/}
          {user.usual_full_name
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")}
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", gap: Spacing.two },
  avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: BorderRadius.xlarge,
    marginBottom: Spacing.one,
    backgroundColor: colors.backgroundLight,
  },

  levelBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.half,
    backgroundColor: colors.backgroundLight,
    borderRadius: BorderRadius.small,
  },
});
