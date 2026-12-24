import { describe, it, expect } from 'vitest'
import { buildSitemap } from './sitemap'

describe('buildSitemap', () => {
  it('lists unique concrete routes and skips 404, wildcard, and param routes', () => {
    const xml = buildSitemap(['/', '/about', '/about', '/404', '*', '/work/:slug', '/work/ha-group'], 'https://x.in', '2026-12-24')
    expect(xml).toContain('<loc>https://x.in/</loc><lastmod>2026-12-24</lastmod>')
    expect(xml).toContain('<loc>https://x.in/about</loc>')
    expect(xml).toContain('<loc>https://x.in/work/ha-group</loc>')
    expect(xml.match(/\/about</g)).toHaveLength(1)
    expect(xml).not.toContain('404')
    expect(xml).not.toContain(':slug')
    expect(xml).not.toContain('*')
  })
})
