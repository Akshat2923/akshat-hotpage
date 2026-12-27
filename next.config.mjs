/** @type {import('next').NextConfig} */
const nextConfig = {
  // Where Pop-Up Scrapbook's pages were: under the app's old name, then a short one. TestFlight
  // builds link to the privacy policy at both.
  async redirects() {
    return [
      { source: "/popbound", destination: "/pop-up-scrapbook", permanent: true },
      { source: "/popbound/privacy", destination: "/pop-up-scrapbook/privacy", permanent: true },
      { source: "/scrapbook", destination: "/pop-up-scrapbook", permanent: true },
      { source: "/scrapbook/privacy", destination: "/pop-up-scrapbook/privacy", permanent: true },
    ];
  },
};

export default nextConfig;
