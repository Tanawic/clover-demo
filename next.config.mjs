/** @type {import('next').NextConfig} */
export default {
  output: 'export',
  basePath: '/clover-demo',
  trailingSlash: true,
  images: { unoptimized: true },
  experimental: { cpus: 1 },
}
