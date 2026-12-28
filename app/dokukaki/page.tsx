import type {Metadata} from 'next';
import {ServiceDetail} from '../../components/service-detail';
import {getServiceBySlug} from '../../lib/services';

// 📄 ドキュメント書き込みの詳細ページ（データは lib/services.ts が正本）
const service = getServiceBySlug('dokukaki');

export const metadata: Metadata = {
  title: 'ドキュメント書き込み｜戌月まぶ',
  description: 'PDFや画像の上にペンや文字で書き込めるツール。',
  alternates: {canonical: '/dokukaki/'},
  openGraph: {
    title: 'ドキュメント書き込み｜戌月まぶ',
    description: 'PDFや画像の上にペンや文字で書き込めるツール。',
    url: '/dokukaki/',
  },
};

/** 📌 ドキュメント書き込みの詳細を表示する */
export default function Page() {
  if (!service) return null;
  return <ServiceDetail service={service} />;
}
