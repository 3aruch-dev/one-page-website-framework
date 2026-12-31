import site from './site.config.mjs';

export default {
  accountId: site.cloudflare.accountId,
  worker: {
    name: site.cloudflare.name,
    compatibilityDate: '2026-12-30',
    domains: [site.domain, `www.${site.domain}`],
    workersDev: false,
    previewUrls: false,
  },
};
