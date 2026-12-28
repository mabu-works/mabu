import type {Metadata} from 'next';
import {ServiceDetail} from '../../components/service-detail';
import {getServiceBySlug} from '../../lib/services';

// 📄 暗号・謎解きメーカーの詳細ページ（データは lib/services.ts が正本）
const service = getServiceBySlug('nazoya');

export const metadata: Metadata = {
  title: '暗号・謎解きメーカー｜戌月まぶ',
  description: '暗号化ツールと、謎解き問題カードの作成。',
  alternates: {canonical: '/nazoya/'},
  openGraph: {
    title: '暗号・謎解きメーカー｜戌月まぶ',
    description: '暗号化ツールと、謎解き問題カードの作成。',
    url: '/nazoya/',
  },
};

/** 📌 暗号・謎解きメーカーの詳細を表示する */
export default function Page() {
  if (!service) return null;
  return <ServiceDetail service={service} />;
}
