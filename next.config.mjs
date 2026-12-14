/** @type {import('next').NextConfig} */
const nextConfig = {
  // GitHub Pages serves static files only: `next build` writes the whole site to /out.
  output: "export",
  // paraskamaliya.github.io/about -> /about/index.html, which Pages serves without the .html.
  trailingSlash: true,
};

export default nextConfig;
