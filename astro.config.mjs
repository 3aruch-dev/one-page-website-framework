import { defineConfig } from 'astro/config';
import site from './site.config.mjs';

export default defineConfig({ site: `https://${site.domain}`, devToolbar: { enabled: false } });
