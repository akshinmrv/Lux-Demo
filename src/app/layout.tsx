import type { Metadata, Viewport } from 'next';
import { Manrope, Cormorant } from 'next/font/google';
import { ThemeProvider } from '@/components/layout/ThemeProvider';
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider';
import './globals.css';

// Premium sans-serif - clean, modern, geometric
const manrope = Manrope({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-sans',
  display: 'swap',
});

// Elegant serif for headings - luxury feel
const cormorant = Cormorant({
  subsets: ['latin', 'latin-ext'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'LUXE | Premium 3D E-ticarət',
    template: '%s | LUXE',
  },
  description:
    'Immersiv 3D vizualizasiya ilə lüks məhsulları kəşf edin. Saatlar, zərgərlik və aksesuarları əvvəlkindən fərqli şəkildə yaşayın.',
  keywords: ['lüks', 'e-ticarət', '3D', 'saatlar', 'zərgərlik', 'premium', 'Azərbaycan'],
  authors: [{ name: 'LUXE' }],
  openGraph: {
    type: 'website',
    locale: 'az_AZ',
    siteName: 'LUXE',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#FAFAFA',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="az"
      suppressHydrationWarning
      className={`${manrope.variable} ${cormorant.variable}`}
    >
      <body className="min-h-screen bg-surface-50 font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
