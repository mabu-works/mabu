import type {Metadata} from 'next';
import {ServiceDetail} from '../../components/service-detail';
import {getServiceBySlug} from '../../lib/services';

// 📄 集中タイマーの詳細ページ（データは lib/services.ts が正本）
const service = getServiceBySlug('shuchuya');

export const metadata: Metadata = {
  title: '集中タイマー｜戌月まぶ',
  description: 'ポモドーロタイマーと集中時間の記録。',
  alternates: {canonical: '/shuchuya/'},
  openGraph: {
    title: '集中タイマー｜戌月まぶ',
    description: 'ポモドーロタイマーと集中時間の記録。',
    url: '/shuchuya/',
  },
};

/** 📌 集中タイマーの詳細を表示する */
export default function Page() {
  if (!service) return null;
  return <ServiceDetail service={service} />;
}
