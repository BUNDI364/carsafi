/** @type {import('next').NextConfig} */
// Static export: produces plain files in /out that can be hosted for free
// on Vercel, Netlify or GitHub Pages.
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;

