export const colors = {
  background: "#ffffff",
  backgroundLight: "#f5f5f5",
  backgroundDark: "#e8e8e8",
  border: "#bfb8a2",
  text: "#141414",
  textMuted: "#4f4f4f",

  primary: "#ff8c61",

  weatherSun: "#f9c343",
  weatherCloud: "#cfcbc4",
  weatherRain: "#92cbff",
  weatherSnow: "#cccccc",
  weatherStorm: "#ffa0a8",
  weatherNight: "#f0adff",
} as const;

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
  seven: 96,
} as const;

export const BorderRadius = {
  small: 4,
  medium: 8,
  large: 16,
  xlarge: 32,
} as const;

export const FontSizes = {
  xsmall: 12,
  small: 16,
  medium: 24,
  large: 32,
  xlarge: 40,
  xxlarge: 48,
} as const;

export const FontFamily = {
  regular: "AppleGaramond",
  bold: "AppleGaramond-Bold",
  italic: "AppleGaramond-Italic",
  light: "AppleGaramond-Light",
} as const;
