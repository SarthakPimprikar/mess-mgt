/**
 * MessBuddy — Color Palette
 *
 * A warm, inviting palette designed for food and hospitality.
 * The primary orange conveys warmth, appetite, and friendliness.
 * Neutral warm grays feel approachable and never sterile.
 *
 * Usage: These are mirrored in globals.css as Tailwind theme tokens.
 * Use these constants for programmatic styling (charts, dynamic themes, etc.)
 */

export const colors = {
  primary: {
    50: "#fff7ed",
    100: "#ffedd5",
    200: "#fed7aa",
    300: "#fdba74",
    400: "#fb923c",
    500: "#f97316", // Main brand color
    600: "#ea580c",
    700: "#c2410c",
    800: "#9a3412",
    900: "#7c2d12",
  },
  accent: {
    50: "#fef2f2",
    100: "#fee2e2",
    200: "#fecaca",
    300: "#fca5a5",
    400: "#f87171",
    500: "#ef4444", // Error / Destructive
    600: "#dc2626",
  },
  success: {
    50: "#f0fdf4",
    100: "#dcfce7",
    500: "#22c55e",
    600: "#16a34a",
  },
  warning: {
    50: "#fffbeb",
    100: "#fef3c7",
    500: "#f59e0b",
    600: "#d97706",
  },
  surface: {
    primary: "#ffffff",
    secondary: "#faf7f5",
    elevated: "#ffffff",
  },
  border: {
    default: "#e8e0da",
    light: "#f0ebe7",
  },
  text: {
    primary: "#1c1917",
    secondary: "#78716c",
    muted: "#a8a29e",
  },
} as const;

export type ColorPalette = typeof colors;
