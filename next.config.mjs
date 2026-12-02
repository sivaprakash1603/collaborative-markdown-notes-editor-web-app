/** @type {import('next').NextConfig} */
const H = 'markdown-editor-mauve.vercel.app'
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // TEMPORARY: redirect cases for the Argus ownership-verification test
  async redirects() {
    const r = (source, destination) => ({ source, destination, permanent: false })
    return [
      r('/argus-r-same', '/argus-ok.html'),
      r('/argus-r-other', 'https://example.com/'),
      r('/argus-r-www', `https://www.${H}/argus-ok.html`),
      r('/argus-r-http', `http://${H}/argus-ok.html`),
      r('/argus-r-c1', '/argus-r-c2'),
      r('/argus-r-c2', '/argus-r-c3'),
      r('/argus-r-c3', '/argus-r-c4'),
      r('/argus-r-c4', '/argus-r-c5'),
      r('/argus-r-c5', '/argus-r-c6'),
      r('/argus-r-c6', '/argus-ok.html'),
    ]
  },
}

export default nextConfig
