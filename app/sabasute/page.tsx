import type {Metadata} from 'next';
import {ServiceDetail} from '../../components/service-detail';
import {getServiceBySlug} from '../../lib/services';

// 📄 サーバーステータスの詳細ページ（データは lib/services.ts が正本）
const service = getServiceBySlug('sabasute');

export const metadata: Metadata = {
  title: 'サーバーステータス｜戌月まぶ',
  description: '運用中の Bot サーバーの稼働状況を公開するページ。',
  alternates: {canonical: '/sabasute/'},
  openGraph: {
    title: 'サーバーステータス｜戌月まぶ',
    description: '運用中の Bot サーバーの稼働状況を公開するページ。',
    url: '/sabasute/',
  },
};

/** 📌 サーバーステータスの詳細を表示する */
export default function Page() {
  if (!service) return null;
  return <ServiceDetail service={service} />;
}
