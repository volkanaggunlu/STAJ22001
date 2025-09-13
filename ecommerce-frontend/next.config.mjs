/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                hostname: process.env.ALLOWED_DOMAIN || 'localhost',
            },
            {
                hostname: 'images.unsplash.com',
            },
        ]
    },
    experimental: {
        serverActions: {
            allowedOrigins: ['www.paytr.com', 'www.selfyarns.com'],
        },
    },
    // ESLint'i build sırasında ignore et (production için)
    eslint: {
        ignoreDuringBuilds: true,
    },
    // TypeScript hatalarını da ignore et (isteğe bağlı)
    typescript: {
        ignoreBuildErrors: true, // true yaparsanız TS hatalarını da ignore eder
    },
};
export default nextConfig;
