import { colors } from "@/constant/theme";
import { NativeTabs } from "expo-router/unstable-native-tabs";

export default function TabLayout() {
  return (
    <NativeTabs
      backgroundColor={colors.backgroundLight}
      indicatorColor={colors.background}
      rippleColor={colors.backgroundDark}
      iconColor={{ default: colors.text, selected: colors.primary }}
    >
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Profile</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="character" md="account_circle" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="search">
        <NativeTabs.Trigger.Label>Search</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="magnifyingglass" md="search" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
