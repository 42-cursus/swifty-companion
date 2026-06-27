import { Text, TextProps, StyleSheet } from "react-native";
import { colors, FontFamily, FontSizes } from "@/constant/theme";

type Variant = "title" | "subtitle" | "caption" | "buttonLabel";

type Props = TextProps & {
  variant: Variant;
};

const variantStyles: Record<Variant, object> = {
  title: {
    fontFamily: FontFamily.bold,
    fontSize: FontSizes.xxlarge,
    letterSpacing: 1,
    textAlign: "center",
    color: colors.text,
  },
  subtitle: {
    // fontFamily: FontFamily.light,
    fontSize: 34,
    color: colors.text,
    letterSpacing: 0.37,
  },
  caption: {
    fontSize: FontSizes.xsmall,
    color: colors.textMuted,
  },
  buttonLabel: {
    fontFamily: FontFamily.bold,
    fontSize: 17,
    letterSpacing: -0.43,
    color: "#fff",
  },
};

export function ThemedText({ variant, style, ...rest }: Props) {
  return <Text style={[variantStyles[variant], style]} {...rest} />;
}
