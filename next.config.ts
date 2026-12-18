import type { NextConfig } from 'next';

const site = new URL(process.env.SITE_URL || 'https://sameemqureshi.github.io/Portfolio/');
const basePath = process.env.NODE_ENV === 'production' ? site.pathname.replace(/\/$/, '') : '';

const config: NextConfig = {
  output: 'export',
  outputFileTracingRoot: process.cwd(),
  basePath,
  env: {
    NEXT_PUBLIC_SITE: site.origin + basePath,
  },
  images: { unoptimized: true },
  trailingSlash: true,
  devIndicators: false,
};
export default config;
