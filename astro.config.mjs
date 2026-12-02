// @ts-check
import { defineConfig } from 'astro/config';

// Old wiki paths are 301-redirected by CloudFront (iptc.org-server,
// terraform/dev-iptc-site.tf), not by Astro: Astro's redirects would be
// case-sensitive meta-refresh pages.
export default defineConfig({
  site: 'https://dev.iptc.org',
  build: {
    format: 'directory',
  },
});
