/**
 * Semantic design tokens for IiD apps.
 *
 * These map to CSS variables (--iid-*) injected by AppLayout.
 * Components reference CSS vars so themes could be swapped.
 */
import { palette } from "./colors";

export const tokens = {
  color: {
    bgBase: palette.background.base,
    bgSurface: palette.background.surface,
    bgElevated: palette.background.elevated,
    bgOverlay: palette.background.overlay,

    borderSubtle: palette.border.subtle,
    borderDefault: palette.border.default,
    borderStrong: palette.border.strong,

    textPrimary: palette.text.primary,
    textSecondary: palette.text.secondary,
    textMuted: palette.text.muted,

    brandCyan: palette.localm.cyan,
    brandBlue: palette.localm.blue,
    brandPurple: palette.localm.purple,
    brandGreen: palette.localm.green,
    brandGold: palette.localm.gold,
  },

  font: {
    sans: "'Inter', 'Segoe UI', Roboto, Arial, sans-serif",
    mono: "'Share Tech Mono', Consolas, 'Courier New', monospace",
    display: "'Outfit', 'Segoe UI', Roboto, Arial, sans-serif",
  },

  headerHeight: "44px",
  footerHeight: "36px",
};
