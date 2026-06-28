import { Text, TextProps } from "react-native";
import { colors, FontFamily, FontSizes } from "@/constant/theme";

type Variant = "title" | "subtitle" | "body" | "caption" | "micro" | "mono";

type Props = TextProps & {
  variant: Variant;
};

const variantStyles: Record<Variant, object> = {
  title: {
    fontFamily: FontFamily.bold,
    fontSize: FontSizes.xxlarge,
    textAlign: "center",
    color: colors.text,
  },
  subtitle: {
    fontSize: 34,
    color: colors.text,
    // letterSpacing: 0.37,
  },
  body: {
    fontSize: FontSizes.medium,
    color: colors.text,
  },
  caption: {
    fontSize: FontSizes.small,
    color: colors.textMuted,
  },
  micro: {
    fontSize: FontSizes.xsmall,
    color: colors.textMuted,
  },
  mono: {
    fontSize: FontSizes.small,
    color: colors.text,
    fontFamily: "monospace",
    letterSpacing: -0.5,
  },
};

export function ThemedText({ variant, style, ...rest }: Props) {
  return <Text style={[variantStyles[variant], style]} {...rest} />;
}
