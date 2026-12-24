export const SITE_ORIGIN = 'https://basictech.in';

const EXCLUDED = new Set(['/404', '*']);

/** Build sitemap.xml content from the prerendered route paths. */
export function buildSitemap(paths: string[], origin: string = SITE_ORIGIN, lastmod?: string): string {
  const urls = [...new Set(paths)]
    .filter(p => !EXCLUDED.has(p) && !p.includes(':') && !p.includes('*'))
    .sort()
    .map(p => {
      const loc = `${origin}${p === '/' ? '/' : p.replace(/\/$/, '')}`;
      return `  <url><loc>${loc}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`;
    });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}
