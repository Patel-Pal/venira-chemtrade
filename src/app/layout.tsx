import type { Metadata, Viewport } from 'next';
import { Fraunces, Inter } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import InitColorSchemeScript from '@mui/material/InitColorSchemeScript';
import AppProviders from '@/components/providers/AppProviders';
import { SAMSUNG_CLASS } from '@/theme/tokens';

const display = Fraunces({ subsets: ['latin'], variable: '--font-display', display: 'swap', axes: ['opsz'] });
const body = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' });

const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: { default: 'Venira Chemtrade | Cosmetic ingredients & raw materials', template: '%s | Venira Chemtrade' },
  description: 'Venira Chemtrade - Trusted Chemical Trading Partner. The power behind the beauty products.',
  applicationName: 'Venira Chemtrade',
  openGraph: { type: 'website', siteName: 'Venira Chemtrade', images: [{ url: '/images/logo-full.png', width: 440, height: 568, alt: 'Venira Chemtrade' }] },
  icons: { icon: '/images/logo-mark.png', apple: '/images/logo-mark.png' },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [{ media: '(prefers-color-scheme: light)', color: '#2B5290' }, { media: '(prefers-color-scheme: dark)', color: '#0B1220' }],
  // Both schemes are fully designed (see theme/tokens.ts); the user's choice is applied via data-theme.
  colorScheme: 'light dark',
  // Required for env(safe-area-inset-*) to be non-zero on notched iPhones (used by the bottom nav).
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: the inline script below may add a class to <html> before React hydrates.
    <html lang="en" data-scroll-behavior="smooth" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        {/* Runs before first paint. Samsung Internet ignores color-scheme opt-outs, so flag it for the few CSS fallbacks in theme/tokens.ts. */}
        <script dangerouslySetInnerHTML={{ __html: `if(/SamsungBrowser/i.test(navigator.userAgent))document.documentElement.classList.add('${SAMSUNG_CLASS}')` }} />
      </head>
      <body>
        {/* Applies the saved/system colour scheme before first paint (no flash). */}
        <InitColorSchemeScript attribute="data-theme" defaultMode="system" />
        <AppProviders>{children}</AppProviders>
        <Analytics />
      </body>
    </html>
  );
}
