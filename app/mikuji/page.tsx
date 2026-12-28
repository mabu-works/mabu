import type {Metadata} from 'next';
import {ServiceDetail} from '../../components/service-detail';
import {getServiceBySlug} from '../../lib/services';

// 📄 おみくじ・今日の運勢の詳細ページ（データは lib/services.ts が正本）
const service = getServiceBySlug('mikuji');

export const metadata: Metadata = {
  title: 'おみくじ・今日の運勢｜戌月まぶ',
  description: '日替わりの運勢とラッキーアイテム。連続訪問の記録つき。',
  alternates: {canonical: '/mikuji/'},
  openGraph: {
    title: 'おみくじ・今日の運勢｜戌月まぶ',
    description: '日替わりの運勢とラッキーアイテム。連続訪問の記録つき。',
    url: '/mikuji/',
  },
};

/** 📌 おみくじ・今日の運勢の詳細を表示する */
export default function Page() {
  if (!service) return null;
  return <ServiceDetail service={service} />;
}
