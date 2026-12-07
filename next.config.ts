import path from 'node:path';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Permet un build de vérification (NEXT_DIST_DIR=.next-build) sans casser `next dev`
  distDir: process.env.NEXT_DIST_DIR || '.next',
  outputFileTracingRoot: path.join(__dirname),
  images: { formats: ['image/avif', 'image/webp'] },
  transpilePackages: ['three'],
};

export default nextConfig;
