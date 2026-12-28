import type {Metadata} from 'next';
import {ServiceDetail} from '../../components/service-detail';
import {getServiceBySlug} from '../../lib/services';

// 📄 架空プロフィール生成器の詳細ページ（データは lib/services.ts が正本）
const service = getServiceBySlug('kakupro');

export const metadata: Metadata = {
  title: '架空プロフィール生成器｜戌月まぶ',
  description: 'ランダム生成したプロフィールをカード画像に。',
  alternates: {canonical: '/kakupro/'},
  openGraph: {
    title: '架空プロフィール生成器｜戌月まぶ',
    description: 'ランダム生成したプロフィールをカード画像に。',
    url: '/kakupro/',
  },
};

/** 📌 架空プロフィール生成器の詳細を表示する */
export default function Page() {
  if (!service) return null;
  return <ServiceDetail service={service} />;
}
