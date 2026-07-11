/** @type {import('next').NextConfig} */
const isGitHubPages = process.env.GITHUB_PAGES === 'true';

const nextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: isGitHubPages ? '/lulu-ai-studio' : '',
  assetPrefix: isGitHubPages ? '/lulu-ai-studio/' : '',
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
