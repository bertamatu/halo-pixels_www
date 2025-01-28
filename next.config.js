/** @type {import('next').NextConfig} */
const nextConfig = {
	reactStrictMode: true,
	optimizeFonts: true,
	compress: true, // Enable gzip compression
	compiler: {
		removeConsole: process.env.NODE_ENV === "production",
	},
	// Optimize script loading
	webpack: (config, { dev, isServer }) => {
		// Only optimize in production
		if (!dev && !isServer) {
			config.optimization.splitChunks.cacheGroups = {
				...config.optimization.splitChunks.cacheGroups,
				// Merge small chunks
				commons: {
					test: /[\\/]node_modules[\\/]/,
					name: "commons",
					chunks: "all",
					minChunks: 2,
					minSize: 0,
				},
			};
		}
		return config;
	},
	// Add proper caching headers
	headers: async () => [
		{
			source: "/:all*(svg|jpg|png)",
			locale: false,
			headers: [
				{
					key: "Cache-Control",
					value: "public, max-age=31536000, immutable",
				},
			],
		},
		{
			source: "/_next/static/:path*",
			headers: [
				{
					key: "Cache-Control",
					value: "public, max-age=31536000, immutable",
				},
			],
		},
	],
};

module.exports = nextConfig;
