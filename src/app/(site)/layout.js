// app/layout.js
import '@fontsource-variable/plus-jakarta-sans';
import { GeistMono } from 'geist/font/mono';
import SmoothScroll from '@/components/SmoothScroll';
import '../globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWA from '@/components/FloatingWA';
import { getSettings } from '@/sanity/data';

export const metadata = {
  metadataBase: new URL('https://www.dev-oz.com'), // WAJIB! Hilangkan warning OG/Twitter images

  title: {
    default: 'DevOz | Bikin Website Gapake Ribet',
    template: '%s | DevOz', // otomatis apply ke semua halaman child (misal "Project X | DevOz")
  },

  icons: {
    icon: '/devoz_.svg',
    apple: '/apple-icon.png', 
  },

  description:
    'DevOz membantu pelaku bisnis membangun website modern, cepat, dan SEO-friendly tanpa ribet, menggunakan teknologi web terbaru seperti Next.js.',

  // Alternates (canonical default)
  alternates: {
    canonical: '/', // root canonical, child pages bisa override
  },

  openGraph: {
    title: 'DevOz – Website Modern & Tepat untuk Bisnis UMKM',
    description:
      'Bangun website modern & SEO-friendly untuk bisnis & UMKM. Cepat, profesional, tanpa ribet!',
    url: '/', // relative → metadataBase akan jadikan absolute
    siteName: 'DevOz',
    images: [
      {
        url: '/og_image.png',
        width: 1200,
        height: 630,
        alt: 'DevOz – Website Modern & Tepat untuk Bisnis UMKM',
      },
    ],
    locale: 'id_ID',
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'DevOz | Bikin Website Tanpa Ribet',
    description:
      'Website modern, cepat, dan SEO-friendly tanpa ribet. Dibangun dengan Next.js oleh DevOz.',
    images: ['https://www.dev-oz.com/og_image.png'], // relative OK
    // creator: '@username_devOz', // optional kalau punya X handle
  },

  // keywords: ['jasa website', 'next.js developer', 'website umkm'], // optional, Google kurang peduli

  // robots: { index: true, follow: true }, // default true
};

export default async function RootLayout({ children }) {
  const settings = await getSettings();
  // Structured Data (Organization / ProfessionalService) – render di sini supaya ada di semua halaman
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'DevOz',
    url: 'https://www.dev-oz.com',
    description:
      'Jasa pembuatan website profesional untuk bisnis dan UMKM. Website modern, cepat, SEO-friendly menggunakan Next.js.',
     image: 'https://www.dev-oz.com/og_image.png',
    logo: 'https://www.dev-oz.com/logo.png', // kalau punya logo
    areaServed: ['Indonesia', 'Turkey'], // tambah Turkey karena base di Sakarya
    priceRange: 'IDR', // atau sesuai
    telephone: `+${settings.whatsapp}`,
    sameAs: [
      settings.instagram,
      'https://x.com/devozdev',
      // tambah social links
    ],
  };

  return (
    <html lang="id" className="scroll-smooth" suppressHydrationWarning>
  <head>
    {/* Favicon */}
    <link rel="icon" href="/devoz_.svg" />

    {/* Google Analytics 4 */}
    {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
      <>
        <script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}`}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}');
            `,
          }}
        />
      </>
    )}

    {/* Global JSON-LD (Organization) */}
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  </head>
  <body
    className={`${GeistMono.variable} font-sans antialiased bg-white text-ink`}
  >
    <SmoothScroll />
    <Header settings={settings} />
    <main>{children}</main>
    <Footer settings={settings} />
    <FloatingWA settings={settings} />
  </body>
</html>
  );
}