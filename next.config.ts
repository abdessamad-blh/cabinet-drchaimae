import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Fully static export: deployable on Vercel, Netlify, Cloudflare Pages or any static host.
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
