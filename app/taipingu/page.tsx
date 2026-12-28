import type {Metadata} from 'next';
import {ServiceDetail} from '../../components/service-detail';
import {getServiceBySlug} from '../../lib/services';

// 📄 タイピング練習の詳細ページ（データは lib/services.ts が正本）
const service = getServiceBySlug('taipingu');

export const metadata: Metadata = {
  title: 'タイピング練習｜戌月まぶ',
  description: 'ローマ字入力の速度と正確さを測るタイピングゲーム。',
  alternates: {canonical: '/taipingu/'},
  openGraph: {
    title: 'タイピング練習｜戌月まぶ',
    description: 'ローマ字入力の速度と正確さを測るタイピングゲーム。',
    url: '/taipingu/',
  },
};

/** 📌 タイピング練習の詳細を表示する */
export default function Page() {
  if (!service) return null;
  return <ServiceDetail service={service} />;
}
