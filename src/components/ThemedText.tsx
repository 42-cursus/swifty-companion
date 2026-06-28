import { Text, TextProps } from "react-native";
import { colors, FontFamily, FontSizes } from "@/constant/theme";

type Variant =
  | "title"
  | "subtitle"
  | "body"
  | "bold"
  | "caption"
  | "micro"
  | "mono";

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
    fontSize: FontSizes.small,
    color: colors.text,
  },
  bold: {
    fontSize: FontSizes.small,
    color: colors.text,
    fontWeight: "500",
  },
  caption: {
    fontSize: FontSizes.small,
    color: colors.textMuted,
  },
  micro: {
    fontSize: FontSizes.xsmall,
    color: colors.text,
    fontWeight: "600",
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
