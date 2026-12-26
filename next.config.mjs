/** @type {import('next').NextConfig} */
const nextConfig = {
  // The app's old name. The first TestFlight builds link to its privacy policy here.
  async redirects() {
    return [
      { source: "/popbound", destination: "/scrapbook", permanent: true },
      { source: "/popbound/privacy", destination: "/scrapbook/privacy", permanent: true },
    ];
  },
};

export default nextConfig;
