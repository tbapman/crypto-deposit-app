/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    MONGODB_URI: process.env.MONGODB_URI,
    WEB3_PROVIDER_URL: process.env.WEB3_PROVIDER_URL,
    USDT_CONTRACT_ADDRESS: process.env.USDT_CONTRACT_ADDRESS,
    JWT_SECRET: process.env.JWT_SECRET,
    NEXTAUTH_URL: process.env.NEXTAUTH_URL,
  },
}

module.exports = nextConfig