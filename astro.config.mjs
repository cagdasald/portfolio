// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import siteBuild from './src/integrations/site-build';

import cloudflare from "@astrojs/cloudflare";

export default defineConfig({
  // Absolute URLs are required by the RSS feed and the sitemap.
  // When the domain is registered, this is the only line that changes.
  site: 'https://cagdasaldogan.com',

  integrations: [
    mdx(),        // write posts as .mdx
    sitemap(),    // emits sitemap-index.xml at build time
    siteBuild(),  // measures the page, emits the service worker
  ],

  build: {
    // /work/index.html instead of /work.html — clean URLs on any static host
    format: 'directory',
  },

  adapter: cloudflare()
});