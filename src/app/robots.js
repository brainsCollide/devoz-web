// app/robots.js
export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',               // izinkan semua crawler crawl seluruh situs
        // disallow: ['/admin', '/private/'], // contoh kalau mau blokir path tertentu
      },
    ],
    sitemap: 'https://www.dev-oz.com/sitemap.xml', // GANTI dengan domain produksi kamu
    // Alternatif dynamic:
    // sitemap: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://dev-oz.com'}/sitemap.xml`,
  };
}