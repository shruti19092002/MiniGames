// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   output: "export"
// };

// module.exports = nextConfig;


/** @type {import('next').NextConfig} */
const nextConfig = {
  // output: "export",
  trailingSlash: true, // Ensures paths are correctly formatted
  images: {
    unoptimized: true, // Required for static exports
  },
  crossOrigin: 'anonymous',
};

module.exports = nextConfig;
