export const CHANNEL_OPTIONS = [
  { value: "rgb", label: "RGB" },
  { value: "red", label: "Red" },
  { value: "green", label: "Green" },
  { value: "blue", label: "Blue" },
] as const;

/** Histogram and curve colours per channel. */
export const CHANNEL_COLORS = {
  rgb: "hsl(var(--muted-foreground) / 0.45)",
  red: "rgb(239 68 68 / 0.5)",
  green: "rgb(34 197 94 / 0.5)",
  blue: "rgb(59 130 246 / 0.5)",
} as const;
