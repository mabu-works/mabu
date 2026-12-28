import type {Metadata} from 'next';
import {ServiceDetail} from '../../components/service-detail';
import {getServiceBySlug} from '../../lib/services';

// 📄 Quote画像メーカーの詳細ページ（データは lib/services.ts が正本）
const service = getServiceBySlug('miaq');

export const metadata: Metadata = {
  title: 'Quote画像メーカー｜戌月まぶ',
  description: '発言を引用風の画像にできるメーカー。',
  alternates: {canonical: '/miaq/'},
  openGraph: {
    title: 'Quote画像メーカー｜戌月まぶ',
    description: '発言を引用風の画像にできるメーカー。',
    url: '/miaq/',
  },
};

/** 📌 Quote画像メーカーの詳細を表示する */
export default function Page() {
  if (!service) return null;
  return <ServiceDetail service={service} />;
}
