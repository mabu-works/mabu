import type {Metadata} from 'next';
import {ServiceDetail} from '../../components/service-detail';
import {getServiceBySlug} from '../../lib/services';

// 📄 席替えツールの詳細ページ（データは lib/services.ts が正本）
const service = getServiceBySlug('sekiya');

export const metadata: Metadata = {
  title: '席替えツール｜戌月まぶ',
  description: '座席表に名前をランダムで割り当てる席替えツール。',
  alternates: {canonical: '/sekiya/'},
  openGraph: {
    title: '席替えツール｜戌月まぶ',
    description: '座席表に名前をランダムで割り当てる席替えツール。',
    url: '/sekiya/',
  },
};

/** 📌 席替えツールの詳細を表示する */
export default function Page() {
  if (!service) return null;
  return <ServiceDetail service={service} />;
}
