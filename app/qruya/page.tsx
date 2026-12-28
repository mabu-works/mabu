import type {Metadata} from 'next';
import {ServiceDetail} from '../../components/service-detail';
import {getServiceBySlug} from '../../lib/services';

// 📄 QRコードメーカーの詳細ページ（データは lib/services.ts が正本）
const service = getServiceBySlug('qruya');

export const metadata: Metadata = {
  title: 'QRコードメーカー｜戌月まぶ',
  description: 'URLやテキストからQRコードを作って保存できるツール。',
  alternates: {canonical: '/qruya/'},
  openGraph: {
    title: 'QRコードメーカー｜戌月まぶ',
    description: 'URLやテキストからQRコードを作って保存できるツール。',
    url: '/qruya/',
  },
};

/** 📌 QRコードメーカーの詳細を表示する */
export default function Page() {
  if (!service) return null;
  return <ServiceDetail service={service} />;
}
