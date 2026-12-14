/**
 * Design tokens derived from the supplied Venira Chemtrade logo (sampled colours).
 *
 * Brand hues (navy / sky / green) are fixed hex values. Every neutral / surface token is a CSS variable so the
 * whole UI re-themes (light <-> dark) without touching components. The variable values live in `lightVars` /
 * `darkVars` below and are injected by the theme's CssBaseline overrides.
 */
const v = (name: string) => `var(--vc-${name})`;

export const lightVars = {
  '--vc-ink': '#12233F',
  '--vc-muted': '#5B6B82',
  '--vc-line': '#E3E9F1',
  '--vc-lineStrong': '#D3DCE8',
  '--vc-canvas': '#F5F8FC',
  '--vc-paper': '#FFFFFF',
  '--vc-surfaceMuted': '#F1F5FA',
  '--vc-skyLight': '#E3F2F8',
  '--vc-skyHover': '#D3EBF5',
  '--vc-greenLight': '#EEF6E2',
  '--vc-skyText': '#1F7A9B',
  '--vc-paperGlass': 'rgba(255,255,255,0.92)',
  '--vc-focus': '#2B5290',
  '--vc-tone-success-bg': '#E6F4EA', '--vc-tone-success-fg': '#1E6B35',
  '--vc-tone-neutral-bg': '#EEF1F6', '--vc-tone-neutral-fg': '#4A5A72',
  '--vc-tone-warning-bg': '#FFF4DB', '--vc-tone-warning-fg': '#8A5A00',
  '--vc-tone-info-bg': '#E3F2F8', '--vc-tone-info-fg': '#1B5F7A',
  '--vc-tone-progress-bg': '#E6ECF9', '--vc-tone-progress-fg': '#2B4C9A',
  '--vc-tone-danger-bg': '#FDE8E8', '--vc-tone-danger-fg': '#9B1C1C',
  '--vc-tone-refund-bg': '#F3E8FD', '--vc-tone-refund-fg': '#6B21A8',
} as const;

export const darkVars: Record<keyof typeof lightVars, string> = {
  '--vc-ink': '#E6ECF5',
  '--vc-muted': '#9AA9BF',
  '--vc-line': '#26334A',
  '--vc-lineStrong': '#3A4A66',
  '--vc-canvas': '#0B1220',
  '--vc-paper': '#121B2C',
  '--vc-surfaceMuted': '#18233A',
  '--vc-skyLight': '#152A3D',
  '--vc-skyHover': '#1D3850',
  '--vc-greenLight': '#17291A',
  '--vc-skyText': '#6CC4E3',
  '--vc-paperGlass': 'rgba(18,27,44,0.9)',
  '--vc-focus': '#8DB9F5',
  '--vc-tone-success-bg': '#12301D', '--vc-tone-success-fg': '#86D9A0',
  '--vc-tone-neutral-bg': '#1E2A3F', '--vc-tone-neutral-fg': '#B4C0D4',
  '--vc-tone-warning-bg': '#3A2D0A', '--vc-tone-warning-fg': '#F2C265',
  '--vc-tone-info-bg': '#12303F', '--vc-tone-info-fg': '#7CCBE6',
  '--vc-tone-progress-bg': '#1B2850', '--vc-tone-progress-fg': '#9DB4F0',
  '--vc-tone-danger-bg': '#3F1A1A', '--vc-tone-danger-fg': '#F29B9B',
  '--vc-tone-refund-bg': '#2C1A44', '--vc-tone-refund-fg': '#D8B4F8',
};

export const brand = {
  navy: '#2B5290',
  navyDark: '#1B3A6B',
  navyDeep: '#10243F',
  sky: '#5DB1CF',
  green: '#8DC04C',
  greenDark: '#4F7F1F',
  grey: '#8E8E8E',
  // Theme-aware neutrals / surfaces (CSS variables).
  ink: v('ink'),
  muted: v('muted'),
  line: v('line'),
  canvas: v('canvas'),
  paper: v('paper'),
  surfaceMuted: v('surfaceMuted'), // table headers, subtle panels
  lineStrong: v('lineStrong'), // input borders
  skyLight: v('skyLight'),
  skyHover: v('skyHover'), // hover on sky-tinted surfaces
  greenLight: v('greenLight'),
  /** Accessible text/icon variant of the brand sky. `sky` stays for decoration/gradients only. */
  skyText: v('skyText'),
  /** Translucent paper for sticky bars / floating chips. */
  paperGlass: v('paperGlass'),
  /** Focus-ring colour. */
  focus: v('focus'),
} as const;

/** Make a theme variable translucent (replaces the old `${hex}88` suffix trick, which can't work on CSS variables). */
export const tint = (color: string, percent: number) => `color-mix(in srgb, ${color} ${percent}%, transparent)`;

/** Status colours tuned to meet WCAG AA with white text and as text on white. */
export const status = { success: '#2E7D32', warning: '#B45309', error: '#C62828', info: '#1F7A9B' } as const;

const tone = (n: string) => ({ bg: v(`tone-${n}-bg`), fg: v(`tone-${n}-fg`) });
/** Soft status "tones" (tinted background + AA-contrast foreground) shared by chips, badges and delta text. */
export const tones = {
  success: tone('success'),
  neutral: tone('neutral'),
  warning: tone('warning'),
  info: tone('info'),
  progress: tone('progress'),
  danger: tone('danger'),
  refund: tone('refund'),
} as const;
/** Breakpoint helper for `sx` media-query keys that need to target "below md" without a theme in scope. */
export const belowMd = '@media (max-width:899.95px)';

export const radius = { xs: 6, sm: 10, md: 14, lg: 20, xl: 28, pill: 999 } as const;

export const shadows = {
  soft: '0 1px 2px rgba(16,36,63,0.04), 0 4px 16px rgba(16,36,63,0.06)',
  lift: '0 2px 4px rgba(16,36,63,0.06), 0 12px 32px rgba(16,36,63,0.12)',
  nav: '0 -4px 24px rgba(16,36,63,0.08)',
} as const;

/** Spacing scale is MUI's 8px base: theme.spacing(n). */
export const layout = { maxWidth: 1280, headerHeight: 72, bottomNavHeight: 64 } as const;

/**
 * Class set on <html> (by an inline script in the root layout) when the page runs in Samsung Internet.
 * Samsung's "force dark mode for web content" ignores every standard opt-out (`color-scheme: only light`,
 * the color-scheme meta tag, prefers-color-scheme), so the few effects its repaint breaks get a fallback.
 */
export const SAMSUNG_CLASS = 'ua-samsung';

/**
 * Gradient-filled text. Under Samsung's forced dark the clipped gradient is darkened together with the
 * surface behind it and the text vanishes; there it falls back to solid `fallback`, which Samsung flips
 * to a readable light colour (and in Samsung light mode looks the same as the gradient's dominant tone).
 */
export const gradientText = (gradient: string, fallback: string) => ({
  color: fallback,
  background: gradient,
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  [`html.${SAMSUNG_CLASS} &`]: { background: 'none', WebkitTextFillColor: 'currentColor' },
});
