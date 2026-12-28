import type {Metadata} from 'next';
import {ServiceDetail} from '../../components/service-detail';
import {getServiceBySlug} from '../../lib/services';

// 📄 診断メーカーの詳細ページ（データは lib/services.ts が正本）
const service = getServiceBySlug('shindanya');

export const metadata: Metadata = {
  title: '診断メーカー｜戌月まぶ',
  description: '名前を入れて楽しむ診断。結果はカード画像で共有可能。',
  alternates: {canonical: '/shindanya/'},
  openGraph: {
    title: '診断メーカー｜戌月まぶ',
    description: '名前を入れて楽しむ診断。結果はカード画像で共有可能。',
    url: '/shindanya/',
  },
};

/** 📌 診断メーカーの詳細を表示する */
export default function Page() {
  if (!service) return null;
  return <ServiceDetail service={service} />;
}
