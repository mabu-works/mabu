import type {Metadata} from 'next';
import {ServiceDetail} from '../../components/service-detail';
import {getServiceBySlug} from '../../lib/services';

// 📄 パスワード生成の詳細ページ（データは lib/services.ts が正本）
const service = getServiceBySlug('pasuya');

export const metadata: Metadata = {
  title: 'パスワード生成｜戌月まぶ',
  description: '推測されにくいパスワードを端末の中だけで生成するツール。',
  alternates: {canonical: '/pasuya/'},
  openGraph: {
    title: 'パスワード生成｜戌月まぶ',
    description: '推測されにくいパスワードを端末の中だけで生成するツール。',
    url: '/pasuya/',
  },
};

/** 📌 パスワード生成の詳細を表示する */
export default function Page() {
  if (!service) return null;
  return <ServiceDetail service={service} />;
}
