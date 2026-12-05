import type { AppThemePalette } from "@zopb/contracts/app-appearance";

function clear(color: string, percent: number): string {
  return `color-mix(in srgb, ${color} ${percent}%, transparent)`;
}

function mix(color: string, other: string, percent: number): string {
  return `color-mix(in srgb, ${color}, ${other} ${percent}%)`;
}

function paletteTokens({ scheme, colors }: AppThemePalette): Record<string, string> {
  const raised = scheme === "light" ? mix(colors.canvas, "#ffffff", 70) : colors.surface;
  const tabsBar = scheme === "light" ? mix(colors.canvas, colors.surface, 30) : colors.surface;
  return {
    "--zopb-bg-canvas": colors.canvas,
    "--zopb-bg-canvas-clear": clear(colors.canvas, 0),
    "--zopb-bg-frame": colors.frame,
    "--zopb-bg-sidebar": colors.sidebar,
    "--zopb-bg-native-sidebar": colors.sidebar,
    "--zopb-bg-sheet": raised,
    "--zopb-bg-sheet-inset": colors.frame,
    "--zopb-bg-grouped": raised,
    "--zopb-bg-surface": raised,
    "--zopb-bg-surface-raised": mix(raised, colors.text, 3),
    "--zopb-bg-control": raised,
    "--zopb-bg-control-hover": mix(raised, colors.text, 4),
    "--zopb-bg-control-active": mix(raised, colors.text, 8),
    "--zopb-tabs-bar-bg": tabsBar,
    "--zopb-tabs-pill-bg": scheme === "light" ? raised : mix(colors.surface, colors.text, 8),
    "--zopb-marketplace-detail-bg": colors.frame,
    "--zopb-bg-overlay": clear(colors.canvas, 92),
    "--zopb-bg-glass": clear(raised, 76),
    "--zopb-scroll-edge-overlay": clear(colors.canvas, 72),

    "--zopb-border": clear(colors.border, 35),
    "--zopb-border-strong": clear(colors.border, 50),
    "--zopb-border-grouped": colors.border,
    "--zopb-dialog-ring": clear(colors.border, 70),
    "--zopb-image-outline": clear(colors.border, 60),
    "--zopb-hover": clear(colors.text, 5),

    "--zopb-text-primary": colors.text,
    "--zopb-text-secondary": mix(colors.text, colors.textMuted, 25),
    "--zopb-text-muted": colors.textMuted,
    "--zopb-text-dim": mix(colors.textMuted, colors.canvas, 30),
    "--zopb-text-placeholder": colors.textMuted,
    "--zopb-text-readable": colors.textMuted,
    "--zopb-text-grouped-secondary": colors.textMuted,
    "--zopb-settings-text-muted": colors.textMuted,

    "--zopb-surface-light": colors.text,
    "--zopb-text-on-light": colors.canvas,
    "--zopb-text-muted-on-light": clear(colors.canvas, 64),
    "--zopb-text-dim-on-light": clear(colors.canvas, 40),
    "--zopb-border-on-light": clear(colors.canvas, 16),

    "--zopb-accent": colors.accent,
    "--zopb-accent-hover": mix(colors.accent, colors.text, 15),
    "--zopb-accent-text": colors.accent,
    "--zopb-accent-soft": clear(colors.accent, 16),
    "--zopb-accent-strong": clear(colors.accent, 34),
    "--zopb-text-on-accent": colors.accentForeground,

    "--zopb-success": colors.success,
    "--zopb-success-text": colors.success,
    "--zopb-success-soft": clear(colors.success, 14),
    "--zopb-success-wash": clear(colors.success, 6),
    "--zopb-warning": colors.warning,
    "--zopb-warning-text": colors.warning,
    "--zopb-warning-soft": clear(colors.warning, 14),
    "--zopb-danger": colors.danger,
    "--zopb-danger-hover": mix(colors.danger, colors.text, 15),
    "--zopb-danger-text": colors.danger,
    "--zopb-danger-soft": clear(colors.danger, 14),
    "--zopb-danger-soft-hover": clear(colors.danger, 22),
    "--zopb-danger-focus": clear(colors.danger, 36),
    "--zopb-danger-border": clear(colors.danger, 45),
  };
}

let applied: string[] = [];

export function applyThemePalette(palette: AppThemePalette | null): void {
  const style = document.documentElement.style;
  for (const name of applied) style.removeProperty(name);
  applied = [];
  if (palette === null) return;
  for (const [name, value] of Object.entries(paletteTokens(palette))) {
    style.setProperty(name, value);
    applied.push(name);
  }
}
