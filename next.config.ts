// ⚙️ Next.js設定（URLの末尾スラッシュとセキュリティヘッダーを現行に合わせる）
import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  trailingSlash: true,
  async headers() {
    return [
      {
        source: '/sw.js',
        headers: [
          {key: 'Cache-Control', value: 'public, max-age=0, must-revalidate'},
        ],
      },
      {
        source: '/news.json',
        headers: [
          {key: 'Cache-Control', value: 'public, max-age=0, must-revalidate'},
        ],
      },
      {
        source: '/:path*',
        headers: [
          {key: 'X-Content-Type-Options', value: 'nosniff'},
          {key: 'Referrer-Policy', value: 'no-referrer'},
        ],
      },
    ];
  },
};

export default nextConfig;
