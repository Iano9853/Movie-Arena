import tailwindcss from '@tailwindcss/vite';
import legacy from '@vitejs/plugin-legacy';
import react from '@vitejs/plugin-react';
import { transform as lightningTransform } from 'lightningcss';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';

/**
 * Unwraps Tailwind v4 @layer blocks in cascade order and emits legacy-safe RGB/Hex fallbacks
 * via LightningCSS so Smart TV browsers (Samsung Tizen, LG webOS, Hisense VIDAA, Android TV < Chrome 111)
 * render colors, spacing, borders, and layouts properly instead of dropping @layer / oklch() rules.
 */
function flattenCssLayers(css: string): string {
  // Remove standalone layer order declarations like `@layer theme, base, components, utilities;`
  let input = css.replace(/@layer\s+[^{};]+;/g, '');
  let result = '';
  let i = 0;

  while (i < input.length) {
    if (input.startsWith('@layer', i)) {
      const nextChar = input[i + 6] || '';
      if (/\s|\{/.test(nextChar)) {
        const braceIdx = input.indexOf('{', i);
        const semiIdx = input.indexOf(';', i);
        if (braceIdx !== -1 && (semiIdx === -1 || braceIdx < semiIdx)) {
          let depth = 1;
          let j = braceIdx + 1;
          let inStr: string | null = null;
          while (j < input.length && depth > 0) {
            const ch = input[j];
            if (inStr) {
              if (ch === '\\') {
                j += 2;
                continue;
              }
              if (ch === inStr) inStr = null;
            } else {
              if (ch === '"' || ch === "'") inStr = ch;
              else if (ch === '{') depth++;
              else if (ch === '}') depth--;
            }
            j++;
          }
          const inner = input.slice(braceIdx + 1, j - 1);
          result += flattenCssLayers(inner);
          i = j;
          continue;
        }
      }
    }
    result += input[i];
    i++;
  }

  return result;
}

function extractCssVars(css: string): Map<string, string> {
  const vars = new Map<string, string>();
  const rootRe = /(?::root|:host)[^{]*\{([^}]*)\}/g;
  let m: RegExpExecArray | null;
  while ((m = rootRe.exec(css)) !== null) {
    const decls = m[1];
    const declRe = /(--[\w-]+)\s*:\s*([^;]+)/g;
    let dm: RegExpExecArray | null;
    while ((dm = declRe.exec(decls)) !== null) {
      vars.set(dm[1].trim(), dm[2].trim());
    }
  }
  return vars;
}

function inlineSimpleColorMixVars(css: string): string {
  const vars = extractCssVars(css);
  const varRe = /var\((--[\w-]+)(?:,\s*([^)]+))?\)/g;
  // Strip @property declarations that older Smart TV engines do not understand
  let out = css.replace(/@property\s+--[\w-]+\s*\{[^}]*\}/g, '');
  // Resolve var(--...) inside color-mix(...) (supporting nested var(...) parentheses)
  for (let pass = 0; pass < 3; pass++) {
    out = out.replace(/color-mix\((?:[^()]+|\([^()]*\))*\)/g, (full) =>
      full.replace(varRe, (_vm: string, name: string, fallback?: string) => vars.get(name) || fallback || _vm)
    );
  }
  return out;
}

function smartTvCssCompatPlugin(): Plugin {
  return {
    name: 'smart-tv-css-compat',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      for (const [fileName, chunk] of Object.entries(bundle)) {
        if (!fileName.endsWith('.css') || chunk.type !== 'asset') continue;
        const rawCss = typeof chunk.source === 'string' ? chunk.source : Buffer.from(chunk.source).toString('utf8');
        try {
          const unwrapped = inlineSimpleColorMixVars(flattenCssLayers(rawCss));
          const transformed = lightningTransform({
            filename: fileName,
            code: Buffer.from(unwrapped, 'utf8'),
            minify: true,
            targets: {
              chrome: 60 << 16,
              safari: 11 << 16,
            },
          });
          chunk.source = Buffer.from(transformed.code).toString('utf8');
        } catch (err) {
          console.warn('[smart-tv-css-compat] Fallback transform skipped:', err);
        }
      }
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      legacy({
        targets: ['chrome >= 53', 'safari >= 11', 'samsung >= 7', 'defaults', 'not IE 11'],
        renderLegacyChunks: true,
        modernPolyfills: true,
      }),
      smartTvCssCompatPlugin(),
    ],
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
    build: {
      target: ['chrome75', 'safari13', 'es2019'],
      cssTarget: ['chrome69', 'safari12'],
      chunkSizeWarningLimit: 900,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (!id.includes('node_modules')) return undefined;
            if (id.includes('firebase')) return 'firebase-vendor';
            if (id.includes('three') || id.includes('@types/three')) return 'three-vendor';
            if (id.includes('motion')) return 'motion-vendor';
            if (id.includes('hls.js')) return 'hls-vendor';
            if (id.includes('lucide-react')) return 'icons-vendor';
            if (id.includes('react-dom') || id.includes('/react/')) return 'react-vendor';
            return undefined;
          },
        },
      },
    },
  };
});
