// The contact form's receiver, next to the site in the client's own Cloudflare account. Deploy it before the site.
import site from '../site.config.mjs';

export default {
  accountId: site.cloudflare.accountId,
  worker: {
    name: `${site.cloudflare.name}-requests`,
    entrypoint: './index.js',
    compatibilityDate: '2026-12-30',
    triggers: [site.domain, `www.${site.domain}`].map((host) => ({ type: 'fetch', pattern: `${host}/api/request`, zone: site.domain })),
    workersDev: false,
    previewUrls: false,
    env: {
      EMAIL: { type: 'send-email', destinationAddress: site.requests.to, allowedSenderAddresses: [`website@${site.domain}`] },
      // No `scope: 'global'` here: it passes a dry run, but Cloudflare refused it for real on a small plan.
      LIMIT: { type: 'rate-limit', namespace: '1001', simple: { limit: 5, period: 60 } },
    },
  },
};
