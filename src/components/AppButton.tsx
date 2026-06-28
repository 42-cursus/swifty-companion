import {
  Pressable,
  Text,
  View,
  StyleSheet,
  type ViewStyle,
  type TextStyle,
} from "react-native";
import { Image, ImageSource } from "expo-image";
import { SymbolView, type SymbolViewProps } from "expo-symbols";
import { BorderRadius, colors, FontSizes, Spacing } from "@/constant/theme";

type Variant = "filled" | "outline";

type IconName = SymbolViewProps["name"];

type Props = {
  label: string;
  onPress: () => void;
  variant?: Variant;
  iconSource?: ImageSource | number | string;
  symbol?: IconName;
  style?: ViewStyle;
};

const variantStyles: Record<Variant, { button: ViewStyle; label: TextStyle }> =
  {
    filled: {
      button: { backgroundColor: colors.text, borderWidth: 0 },
      label: { color: colors.background },
    },
    outline: {
      button: {
        backgroundColor: "transparent",
        borderWidth: 1,
        borderColor: colors.border,
      },
      label: { color: colors.text },
    },
  };

export function AppButton({
  label,
  onPress,
  variant = "filled",
  iconSource,
  symbol,
  style,
}: Props) {
  const v = variantStyles[variant];
  const iconColor = v.label.color as string;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        v.button,
        pressed && styles.pressed,
        style,
      ]}
    >
      {symbol ? (
        <View style={styles.iconBox}>
          <SymbolView
            name={symbol}
            tintColor={iconColor}
            size={FontSizes.medium}
          />
        </View>
      ) : iconSource ? (
        <View style={styles.iconBox}>
          <Image
            source={iconSource}
            style={styles.iconImage}
            contentFit="contain"
            transition={100}
            tintColor={iconColor}
          />
        </View>
      ) : (
        <View style={styles.iconBox}>
          <Text style={styles.iconText}>42</Text>
        </View>
      )}
      <Text style={[styles.label, v.label]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.four,
    borderRadius: BorderRadius.medium,
    gap: Spacing.two,

    width: "auto",
    alignSelf: "center",
  },
  pressed: {
    opacity: 0.85,
  },
  iconBox: {
    width: 24,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  iconText: {
    fontSize: 24,
  },
  iconImage: {
    width: "100%",
    height: "100%",
  },
  label: {
    fontSize: FontSizes.small,
    letterSpacing: -0.43,
  },
});
