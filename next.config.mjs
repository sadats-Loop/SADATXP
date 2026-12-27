/** @type {import('next').NextConfig} */
const nextConfig = {
  // This portfolio is entirely client-side and can be hosted as static files.
  // Cloudflare Pages serves the generated /out directory.
  output: "export",
  poweredByHeader: false,
  reactStrictMode: true
};

export default nextConfig;
