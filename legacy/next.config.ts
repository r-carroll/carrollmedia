import type { NextConfig } from 'next'

/* The legacy site needs a config of its own: without one, Next.js picks up
 * the studio site's next.config.ts from the folder above and applies its
 * redirects, which send old.carrollmedia.dev's own pages back to itself. */
const nextConfig: NextConfig = {}

export default nextConfig
