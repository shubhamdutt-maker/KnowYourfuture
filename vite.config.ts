import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';

/**
 * Inlines all emitted CSS and JS assets directly into dist/index.html during
 * production builds so the output is a single self-contained HTML file ready
 * for zero-config deployment on Cloudflare Pages (e.g. knowyourfuture.pages.dev).
 */
function singleFileHtmlPlugin(): Plugin {
  return {
    name: 'inline-single-file-html',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const htmlKey = Object.keys(bundle).find((key) => key.endsWith('.html'));
      if (!htmlKey) return;
      const htmlAsset = bundle[htmlKey];
      if (htmlAsset.type !== 'asset' || typeof htmlAsset.source !== 'string') return;

      let html = htmlAsset.source;

      for (const [fileName, chunk] of Object.entries(bundle)) {
        if (chunk.type === 'asset' && fileName.endsWith('.css') && typeof chunk.source === 'string') {
          const escapedName = fileName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          const linkRegex = new RegExp(
            `<link[^>]*href=["']\\.?/?${escapedName}["'][^>]*>`,
            'gi'
          );
          html = html.replace(linkRegex, () => `<style>${chunk.source}</style>`);
          delete bundle[fileName];
        } else if (chunk.type === 'chunk' && fileName.endsWith('.js') && chunk.isEntry) {
          const escapedName = fileName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          const scriptRegex = new RegExp(
            `<script[^>]*src=["']\\.?/?${escapedName}["'][^>]*>\\s*</script>`,
            'gi'
          );
          const safeCode = chunk.code.replace(/<\/script>/gi, '<\\/script>');
          html = html.replace(
            scriptRegex,
            () => `<script type="module">${safeCode}</script>`
          );
          delete bundle[fileName];
        }
      }

      htmlAsset.source = html;
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      singleFileHtmlPlugin(),
      // Copies src/assets into dist/ if present.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }
        },
      },
    ],
    build: {
      cssCodeSplit: false,
      assetsInlineLimit: 100000000,
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
