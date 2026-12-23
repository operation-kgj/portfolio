import { defineConfig } from 'astro/config';

// SITE_URL and BASE_PATH come from the GitHub Pages workflow.
// Locally the site runs at the root.
export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  // Content-Security-Policy as a <meta> tag (GitHub Pages cannot send headers).
  // Astro hashes every inline script and style it emits; everything else must be same-origin.
  security: {
    csp: {
      algorithm: 'SHA-256',
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        // data: because Vite inlines the smallest font subset into the CSS.
        "font-src 'self' data:",
        "media-src 'none'",
        "frame-src 'none'",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'none'",
        'upgrade-insecure-requests',
      ],
    },
  },
});
