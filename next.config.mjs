/** @type {import('next').NextConfig} */
const isGhPages = process.env.GITHUB_ACTIONS === 'true';

const nextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: isGhPages ? '/Portfolio-monic-arindra' : '',
  assetPrefix: isGhPages ? '/Portfolio-monic-arindra/' : '',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
