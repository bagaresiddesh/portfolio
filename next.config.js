const nextConfig = {
  images: {
    unoptimized: true, // Required for image compatibility with next export
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'siddesh-bagare-portfolio.s3.ap-south-1.amazonaws.com',
        pathname: '/**'
      }
    ]
  },
  env: {
    // Inlined at build time; the footer uses it for the pre-rendered copyright year
    BUILD_YEAR: String(new Date().getFullYear())
  },
  trailingSlash: true, // Optional: useful for S3-style URLs
  output: 'export' // Required for next export
}

module.exports = nextConfig
