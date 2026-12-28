import type {Metadata} from 'next';
import {ServiceDetail} from '../../components/service-detail';
import {getServiceBySlug} from '../../lib/services';

// 📄 抽選ツールの詳細ページ（データは lib/services.ts が正本）
const service = getServiceBySlug('kujiya');

export const metadata: Metadata = {
  title: '抽選ツール｜戌月まぶ',
  description: '参加者リストから複数人をまとめて抽選できるツール。',
  alternates: {canonical: '/kujiya/'},
  openGraph: {
    title: '抽選ツール｜戌月まぶ',
    description: '参加者リストから複数人をまとめて抽選できるツール。',
    url: '/kujiya/',
  },
};

/** 📌 抽選ツールの詳細を表示する */
export default function Page() {
  if (!service) return null;
  return <ServiceDetail service={service} />;
}
