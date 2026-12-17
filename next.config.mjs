/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: process.env.GITHUB_PAGES === 'true' ? '/Sanket-s-Portfolio' : '',
  trailingSlash: true,
  images: { unoptimized: true },
}

export default nextConfig
