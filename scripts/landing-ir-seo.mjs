/**
 * Search tweaks for the Iranian landing (purrpose.ir), applied by sync-landing-ir.mjs.
 * Safe to run twice on the same page.
 *
 *   node scripts/landing-ir-seo.mjs apps/landing-ir/index.html   (re-apply by hand)
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { faqIr } from './landing-ir-faq.mjs';
import { BAZAAR_URL, downloadIr } from './landing-ir-download.mjs';

export const SITE = 'https://purrpose.ir/';
export const CONTACT_EMAIL = 'info@purrpose.ir';

const ORG = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE}#org`,
  name: 'پرپس',
  alternateName: 'Purrpose',
  url: SITE,
  logo: `${SITE}icons/icon-512.png`,
  email: CONTACT_EMAIL,
};

export function seoIr(html) {
  // The app's structured data: Persian name first, what it runs on here, prices in rials.
  html = html.replace(
    /<script type="application\/ld\+json">(\{"@context": ?"https:\/\/schema\.org", ?"@type": ?"SoftwareApplication"[\s\S]*?)<\/script>/,
    (_, json) => {
      const d = JSON.parse(json);
      d.name = 'پرپس';
      d.alternateName = 'Purrpose';
      d.operatingSystem = 'Android, iOS, Web';
      d.downloadUrl = BAZAAR_URL;
      d.installUrl = BAZAAR_URL;
      d.applicationCategory = 'ProductivityApplication';
      d.inLanguage = 'fa';
      d.image = `${SITE}icons/icon-512.png`;
      d.offers = { '@type': 'Offer', price: '0', priceCurrency: 'IRR' };
      d.publisher = { '@id': `${SITE}#org` };
      return `<script type="application/ld+json">${JSON.stringify(d)}</script>`;
    },
  );
  html = html.replace(
    /<script type="application\/ld\+json">(\{"@context": ?"https:\/\/schema\.org", ?"@type": ?"WebSite"[\s\S]*?)<\/script>/,
    (_, json) => {
      const d = JSON.parse(json);
      d.name = 'پرپس';
      d.alternateName = 'Purrpose';
      d.inLanguage = 'fa';
      d.publisher = { '@id': `${SITE}#org` };
      return `<script type="application/ld+json">${JSON.stringify(d)}</script>`;
    },
  );
  // The page script used to set the tab title to just "پرپس" after load; Google reads the
  // rendered page, so keep the full, descriptive <title>.
  html = html.replace("if(LANG==='fa')document.title='پرپس';", '');
  html = faqIr(html);
  html = downloadIr(html);
  if (!html.includes('"@type":"Organization"')) {
    html = html.replace('</head>', `<script type="application/ld+json">${JSON.stringify(ORG)}</script>\n</head>`);
  }
  return html;
}

export function sitemap(today = new Date().toISOString().slice(0, 10)) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq><priority>1.0</priority>
  </url>
  <url>
    <loc>${SITE}deliveries</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq><priority>0.7</priority>
  </url>
  <url>
    <loc>${SITE}nazi</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq><priority>0.6</priority>
  </url>
  <url>
    <loc>${SITE}nasnas</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq><priority>0.6</priority>
  </url>
  <url>
    <loc>${SITE}contact</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq><priority>0.5</priority>
  </url>
</urlset>
`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const file = process.argv[2];
  writeFileSync(file, seoIr(readFileSync(file, 'utf8')));
  console.log('updated', file);
}
