/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: the site stays a fully static site on Vercel,
  // matching the sibling sites (bosai / mabusaba).
  output: "export",
  // Detail pages live at /<slug>/ : emit out/<slug>/index.html (directory-style
  // output) so every page is served from its own folder, like the sibling sites.
  trailingSlash: true,
};

export default nextConfig;
