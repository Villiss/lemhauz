import type { NextConfig } from "next";

// Content-Security-Policy is set per-request (with a nonce) in proxy.ts,
// since Next.js needs a unique nonce per request to allow its own inline
// hydration scripts under a strict script-src.
const securityHeaders = [
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
  },
];

const nextConfig: NextConfig = {
  // Workspace packages ship TypeScript source.
  transpilePackages: ['@lemhauz/ui'],
  images: {
    // Project screenshots from Sanity; served to visitors through /_next/image, so CSP stays 'self'.
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.sanity.io', pathname: '/images/**' }],
  },
  // The Studio is a standalone hosted app (studio/), not part of this site — /studio is just a shortcut.
  async redirects() {
    return [{ source: '/studio/:path*', destination: 'https://lemhauz.sanity.studio/:path*', permanent: false }];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
