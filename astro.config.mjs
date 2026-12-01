import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import agentFiles from './scripts/agent-files.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://kabadigitalinc.com',
  redirects: {
    '/work/': '/ventures/',
    '/stack/': '/technology/',
    '/work/clawbuilders/': '/ventures/clawbuilders/',
    '/startups/': '/co-build/',
    '/insights/': '/blog/',
    '/insights/build-or-buy-ai-tools/': '/blog/build-or-buy-ai-tools/',
    '/insights/where-should-a-small-business-start-with-ai/': '/blog/where-should-a-small-business-start-with-ai/',
    '/insights/cloudflare-startup-program-before-you-apply/': '/blog/cloudflare-startup-program-before-you-apply/',

    '/insights/how-to-build-an-ai-agent-on-cloudflare/': '/blog/how-to-build-an-ai-agent-on-cloudflare/',
    '/services/ai-workshops/': '/workshops/',
  },
  integrations: [react(), sitemap(), agentFiles()],
  vite: {
    plugins: [tailwindcss()],
  },
});
