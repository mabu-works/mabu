import type {Metadata} from 'next';
import {ServiceDetail} from '../../components/service-detail';
import {getServiceBySlug} from '../../lib/services';

// 📄 ルーレットメーカーの詳細ページ（データは lib/services.ts が正本）
const service = getServiceBySlug('ruletto');

export const metadata: Metadata = {
  title: 'ルーレットメーカー｜戌月まぶ',
  description: '項目を入れて回せる汎用ルーレット。設定の共有も可能。',
  alternates: {canonical: '/ruletto/'},
  openGraph: {
    title: 'ルーレットメーカー｜戌月まぶ',
    description: '項目を入れて回せる汎用ルーレット。設定の共有も可能。',
    url: '/ruletto/',
  },
};

/** 📌 ルーレットメーカーの詳細を表示する */
export default function Page() {
  if (!service) return null;
  return <ServiceDetail service={service} />;
}
