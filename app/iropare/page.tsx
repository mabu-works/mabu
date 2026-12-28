import type {Metadata} from 'next';
import {ServiceDetail} from '../../components/service-detail';
import {getServiceBySlug} from '../../lib/services';

// 📄 カラーパレットの詳細ページ（データは lib/services.ts が正本）
const service = getServiceBySlug('iropare');

export const metadata: Metadata = {
  title: 'カラーパレット｜戌月まぶ',
  description: '画像から色を抽出したり、配色を作ったりできるツール。',
  alternates: {canonical: '/iropare/'},
  openGraph: {
    title: 'カラーパレット｜戌月まぶ',
    description: '画像から色を抽出したり、配色を作ったりできるツール。',
    url: '/iropare/',
  },
};

/** 📌 カラーパレットの詳細を表示する */
export default function Page() {
  if (!service) return null;
  return <ServiceDetail service={service} />;
}
