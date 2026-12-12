/** Design tokens derived from the supplied Venira Chemtrade logo (sampled colours). */
export const brand = {
  navy: '#2B5290',
  navyDark: '#1B3A6B',
  navyDeep: '#10243F',
  sky: '#5DB1CF',
  skyLight: '#E3F2F8',
  green: '#8DC04C',
  greenDark: '#4F7F1F',
  greenLight: '#EEF6E2',
  grey: '#8E8E8E',
  ink: '#12233F',
  muted: '#5B6B82',
  line: '#E3E9F1',
  canvas: '#F5F8FC',
  paper: '#FFFFFF',
  // Semantic additions (single source for values that used to be repeated as literals).
  surfaceMuted: '#F1F5FA', // table headers, subtle panels
  lineStrong: '#D3DCE8', // input borders
  skyHover: '#D3EBF5', // hover on sky-tinted surfaces
  /** Accessible text/icon variant of the brand sky (>= 4.5:1 on white). `sky` stays for decoration/gradients only. */
  skyText: '#1F7A9B',
  /** Translucent paper for sticky bars / floating chips. */
  paperGlass: 'rgba(255,255,255,0.92)',
} as const;

/** Status colours tuned to meet WCAG AA with white text and as text on white. */
export const status = { success: '#2E7D32', warning: '#B45309', error: '#C62828', info: '#1F7A9B' } as const;

/** Soft status "tones" (tinted background + AA-contrast foreground) shared by chips, badges and delta text. */
export const tones = {
  success: { bg: '#E6F4EA', fg: '#1E6B35' },
  neutral: { bg: '#EEF1F6', fg: '#4A5A72' },
  warning: { bg: '#FFF4DB', fg: '#8A5A00' },
  info: { bg: '#E3F2F8', fg: '#1B5F7A' },
  progress: { bg: '#E6ECF9', fg: '#2B4C9A' },
  danger: { bg: '#FDE8E8', fg: '#9B1C1C' },
  refund: { bg: '#F3E8FD', fg: '#6B21A8' },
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
