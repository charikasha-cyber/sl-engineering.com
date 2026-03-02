import { NextResponse } from 'next/server';

export async function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://sl-engineering.com';
  const languages = ['en', 'de'];
  
  const pages = [
    '',
    '/about',
    '/products',
    '/quality',
    '/global-supply',
    '/distributor',
    '/contact',
    '/marine-compressor-valve-manufacturer',
    '/hamworthy-compressor-valves',
    '/sperre-compressor-valves'
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${languages.map(lang => 
  pages.map(page => `  <url>
    <loc>${baseUrl}/${lang}${page}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${page === '' ? '1.0' : '0.8'}</priority>
    ${languages.map(altLang => altLang !== lang ? `<xhtml:link rel="alternate" hreflang="${altLang}" href="${baseUrl}/${altLang}${page}" />` : '').join('\n    ')}
  </url>`).join('\n')
).join('\n')}
</urlset>`;

  return new NextResponse(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
}
