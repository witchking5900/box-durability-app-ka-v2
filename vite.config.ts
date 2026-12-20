import fs from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const pkg = JSON.parse(fs.readFileSync(new URL('./package.json', import.meta.url), 'utf8'));
const buildNum = process.env.GITHUB_RUN_NUMBER;
const appVersion = buildNum ? `v${pkg.version}-b${buildNum}` : `v${pkg.version}`;

export default defineConfig({
  plugins: [react()],
  base: './',
  define: {
    __APP_VERSION__: JSON.stringify(appVersion),
  },
});
