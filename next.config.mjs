import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Legacy URL map (old /blog/ show-note slugs + churned podcast slugs).
// Regenerate with: node scripts/generate-redirects.mjs
const legacyRedirects = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'data', 'redirects.json'), 'utf-8')
);

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // bradroth.com/meet is a static page that books through these routes (Brad, 2026-11-26).
  async headers() {
    return [
      {
        source: '/api/meet/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: 'https://bradroth.com' },
          { key: 'Access-Control-Allow-Methods', value: 'GET, POST, OPTIONS' },
          { key: 'Access-Control-Allow-Headers', value: 'Content-Type' },
          { key: 'Vary', value: 'Origin' },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        // The single booking URL for every published surface. Everything we
        // publish links here, never straight to the scheduler, so the booking
        // tool can change without reprinting a link we have already sent.
        // `?s=<surface>` rides through to the scheduler and shows up in the
        // Vercel request log, which is how we attribute a booking to a channel.
        // Canon: ~/clawd/canon/CTA_STANDARD.md
        // 2026-11-10: Acuity replaced by Brad's own scheduler. The 15-minute intro matches the published copy.
        source: '/call',
        destination: '/meet/intro',
        permanent: false,
      },
      {
        source: '/resources/white-papers',
        destination: '/resources',
        permanent: true,
      },
      {
        source: '/white-paper',
        destination: '/resources',
        permanent: true,
      },
      {
        source: '/whitepaper',
        destination: '/resources',
        permanent: true,
      },
      {
        // Dollar ALT removed from the site (Brad, 2027-01-01). It stays in THORPM.
        source: '/models/dollar-alt/:path*',
        destination: '/models',
        permanent: false,
      },
      {
        source: '/documents/thor-dollar-alt-factsheet.pdf',
        destination: '/models',
        permanent: false,
      },
      {
        source: '/analyze',
        destination: '/models',
        permanent: true,
      },
      {
        // LinkedIn outreach sent /analyzer (not /analyze) to thousands of
        // leads; it 404'd. Several replied to say the link was broken.
        source: '/analyzer',
        destination: '/models',
        permanent: true,
      },
      {
        source: '/analyzer/:path*',
        destination: '/models',
        permanent: true,
      },
      {
        source: '/analyze/:path*',
        destination: '/models',
        permanent: true,
      },
      {
        source: '/newsletter',
        destination: '/blog',
        permanent: true,
      },
      ...legacyRedirects,
    ];
  },
};

export default nextConfig;
