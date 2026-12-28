import type {Metadata} from 'next';
import {ServiceDetail} from '../../components/service-detail';
import {getServiceBySlug} from '../../lib/services';

// 📄 あみだくじメーカーの詳細ページ（データは lib/services.ts が正本）
const service = getServiceBySlug('amidaya');

export const metadata: Metadata = {
  title: 'あみだくじメーカー｜戌月まぶ',
  description: '参加者と結果を入れるだけであみだくじを自動生成。',
  alternates: {canonical: '/amidaya/'},
  openGraph: {
    title: 'あみだくじメーカー｜戌月まぶ',
    description: '参加者と結果を入れるだけであみだくじを自動生成。',
    url: '/amidaya/',
  },
};

/** 📌 あみだくじメーカーの詳細を表示する */
export default function Page() {
  if (!service) return null;
  return <ServiceDetail service={service} />;
}
