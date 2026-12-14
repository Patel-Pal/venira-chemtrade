'use client';
import { createTheme } from '@mui/material/styles';
import { belowMd, brand, darkVars, lightVars, radius, shadows, status } from './tokens';

const display = 'var(--font-display), Georgia, "Times New Roman", serif';
const body = 'var(--font-body), system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

const base: NonNullable<Parameters<typeof createTheme>[0]> = {
  breakpoints: { values: { xs: 0, sm: 600, md: 900, lg: 1200, xl: 1536 } },
  spacing: 8,
  // sx={{ borderRadius: n }} multiplies this base: n=3 -> 12px, 4 -> 16px, 5 -> 20px, 6 -> 24px, 7 -> 28px.
  shape: { borderRadius: 4 },
  // CSS variables + `data-theme` selector: the active scheme is switched by setting data-theme on <html>
  // (done pre-paint by InitColorSchemeScript, and at runtime by useColorScheme).
  cssVariables: { colorSchemeSelector: 'data-theme' },
  colorSchemes: {
    light: {
      palette: {
        primary: { main: brand.navy, dark: brand.navyDark, light: brand.sky, contrastText: '#fff' },
        secondary: { main: brand.greenDark, light: brand.green, contrastText: '#fff' },
        info: { main: status.info, light: brand.sky, contrastText: '#fff' },
        success: { main: status.success },
        warning: { main: status.warning, contrastText: '#fff' },
        error: { main: status.error },
        background: { default: lightVars['--vc-canvas'], paper: lightVars['--vc-paper'] },
        text: { primary: lightVars['--vc-ink'], secondary: lightVars['--vc-muted'] },
        divider: lightVars['--vc-line'],
      },
    },
    dark: {
      palette: {
        primary: { main: '#8DB9F5', dark: '#6A9BE0', light: '#B5D2FA', contrastText: '#0B1220' },
        secondary: { main: '#A6D46A', light: '#C3E595', contrastText: '#0B1220' },
        info: { main: '#6CC4E3', light: brand.sky, contrastText: '#0B1220' },
        success: { main: '#66BB6A' },
        warning: { main: '#F2A33A', contrastText: '#0B1220' },
        error: { main: '#EF7C7C' },
        background: { default: darkVars['--vc-canvas'], paper: darkVars['--vc-paper'] },
        text: { primary: darkVars['--vc-ink'], secondary: darkVars['--vc-muted'] },
        divider: darkVars['--vc-line'],
      },
    },
  },  typography: {
    fontFamily: body,
    h1: { fontFamily: display, fontWeight: 600, fontSize: 'clamp(2.25rem, 5vw + 1rem, 4rem)', lineHeight: 1.08, letterSpacing: '-0.02em' },
    h2: { fontFamily: display, fontWeight: 600, fontSize: 'clamp(1.75rem, 3vw + 0.75rem, 2.75rem)', lineHeight: 1.12, letterSpacing: '-0.015em' },
    h3: { fontFamily: display, fontWeight: 600, fontSize: 'clamp(1.35rem, 2vw + 0.6rem, 2rem)', lineHeight: 1.2 },
    h4: { fontFamily: display, fontWeight: 600, fontSize: '1.5rem', lineHeight: 1.25 },
    h5: { fontWeight: 700, fontSize: '1.125rem', lineHeight: 1.3 },
    h6: { fontWeight: 700, fontSize: '1rem', lineHeight: 1.35 },
    subtitle1: { fontSize: '1.0625rem', lineHeight: 1.6, color: brand.muted },
    body1: { fontSize: '1rem', lineHeight: 1.65 },
    body2: { fontSize: '0.9rem', lineHeight: 1.55 },
    button: { fontWeight: 600, textTransform: 'none', letterSpacing: '0.01em' },
    overline: { fontWeight: 700, letterSpacing: '0.14em', fontSize: '0.72rem' },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        // Theme-aware neutrals/surfaces (brand.* in tokens.ts) are CSS variables defined per scheme here. `color-scheme`
        // is declared explicitly per scheme so browsers' own auto-dark never fights the app's theme.
        ':root': { ...lightVars, colorScheme: 'light' },
        '[data-theme="dark"]': { ...darkVars, colorScheme: 'dark' },
        '@media print': { ':root, [data-theme="dark"]': { ...lightVars, colorScheme: 'light' } },
        html: { scrollBehavior: 'smooth', WebkitTextSizeAdjust: '100%', textSizeAdjust: '100%' },
        // background-attachment:fixed is unsupported / janky on iOS Safari, so it is desktop-only.
        body: { overflowX: 'hidden', paddingLeft: 'env(safe-area-inset-left)', paddingRight: 'env(safe-area-inset-right)', WebkitFontSmoothing: 'antialiased', WebkitTapHighlightColor: 'transparent', backgroundImage: 'url(/images/molecules.svg)', backgroundRepeat: 'repeat', backgroundSize: '560px 560px', backgroundAttachment: 'scroll', '@media (min-width:900px)': { backgroundAttachment: 'fixed' }, '[data-theme="dark"] &': { backgroundImage: 'none' }, '@media print': { backgroundImage: 'none' } },
        '@media (prefers-reduced-motion: reduce)': { html: { scrollBehavior: 'auto' }, '*': { animationDuration: '0.01ms !important', transitionDuration: '0.01ms !important' } },
        'a': { color: 'inherit' },
        // Navy (not sky) so the ring keeps >= 3:1 contrast on white surfaces.
        ':focus-visible': { outline: `3px solid ${brand.focus}`, outlineOffset: 2 },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: radius.sm + 2, minHeight: 44, paddingInline: 22 },
        sizeLarge: { minHeight: 52, fontSize: '1rem', paddingInline: 30 },
        // 36px is fine for a mouse; phones/tablets get the 44px minimum touch target.
        sizeSmall: { minHeight: 36, [belowMd]: { minHeight: 44 } },
        contained: { transition: 'transform .2s, box-shadow .2s, background .2s' },
        containedPrimary: { background: `linear-gradient(135deg, ${brand.navy}, ${brand.navyDark})`, boxShadow: '0 4px 14px rgba(43,82,144,.28)', '&:hover': { background: `linear-gradient(135deg, ${brand.navyDark}, ${brand.navyDeep})`, transform: 'translateY(-1px)', boxShadow: '0 8px 20px rgba(43,82,144,.35)' }, '&:active': { transform: 'none' } },
        outlinedPrimary: { borderWidth: 1.5, '&:hover': { borderWidth: 1.5, background: brand.skyLight } },
      },
      variants: [
        { props: { variant: 'soft' as never }, style: { background: brand.skyLight, color: brand.navy, '&:hover': { background: brand.skyHover } } },
      ],
    },
    MuiPaginationItem: { styleOverrides: { root: { [belowMd]: { minWidth: 44, height: 44, borderRadius: radius.sm } } } },
    MuiLink: { styleOverrides: { root: { textUnderlineOffset: 3 } } },
    MuiIconButton: { styleOverrides: { root: { minWidth: 44, minHeight: 44 } } },
    MuiCard: { defaultProps: { elevation: 0 }, styleOverrides: { root: { borderRadius: radius.lg, border: `1px solid ${brand.line}`, boxShadow: shadows.soft, backgroundImage: 'none' } } },
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' }, rounded: { borderRadius: radius.lg } } },
    MuiTextField: { defaultProps: { variant: 'outlined', size: 'medium', fullWidth: true } },
    MuiOutlinedInput: {
      styleOverrides: {
        root: { borderRadius: radius.sm + 2, background: brand.paper, '& fieldset': { borderColor: brand.lineStrong }, '&:hover fieldset': { borderColor: brand.sky }, '&.Mui-focused': { boxShadow: `0 0 0 4px ${brand.sky}33` } },
        input: { paddingBlock: 14 },
      },
    },
    MuiChip: { styleOverrides: { root: { borderRadius: radius.pill, fontWeight: 600 } } },
    MuiDialog: { styleOverrides: { paper: { borderRadius: radius.lg } } },
    MuiDrawer: { styleOverrides: { paper: { borderTopLeftRadius: 0 } } },
    MuiTableCell: { styleOverrides: { head: { fontWeight: 700, color: brand.muted, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.06em', background: brand.surfaceMuted } } },
    MuiTooltip: { defaultProps: { arrow: true } },
  },
};

export const theme = createTheme(base);

export { darkVars, lightVars };

declare module '@mui/material/Button' {
  interface ButtonPropsVariantOverrides {
    soft: true;
  }
}
