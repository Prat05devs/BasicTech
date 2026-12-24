import fs from 'fs';
import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import mdx from '@mdx-js/rollup';
import remarkFrontmatter from 'remark-frontmatter';
import remarkMdxFrontmatter from 'remark-mdx-frontmatter';
import { buildSitemap } from './lib/sitemap';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    let renderedPaths: string[] = [];
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [
        { enforce: 'pre', ...mdx({ remarkPlugins: [remarkFrontmatter, remarkMdxFrontmatter] }) },
        react(),
      ],
      ssgOptions: {
        // Explicitly include '/' and '/404' so vite-react-ssg emits both index.html and 404.html.
        // The '*' wildcard route cannot be auto-discovered, so we name the output path directly.
        includedRoutes(paths: string[]) {
          renderedPaths = paths.filter(p => p !== '*');
          return [...renderedPaths, '/404'];
        },
        onFinished() {
          const lastmod = new Date().toISOString().slice(0, 10);
          fs.writeFileSync(path.resolve(__dirname, 'dist/sitemap.xml'), buildSitemap(renderedPaths, undefined, lastmod));
        },
      },
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
