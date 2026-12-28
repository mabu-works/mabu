import type {Metadata} from 'next';
import {ServiceDetail} from '../../components/service-detail';
import {getServiceBySlug} from '../../lib/services';

// 📄 グループ分けツールの詳細ページ（データは lib/services.ts が正本）
const service = getServiceBySlug('wakeya');

export const metadata: Metadata = {
  title: 'グループ分けツール｜戌月まぶ',
  description: '参加者リストをグループに自動で振り分けるツール。',
  alternates: {canonical: '/wakeya/'},
  openGraph: {
    title: 'グループ分けツール｜戌月まぶ',
    description: '参加者リストをグループに自動で振り分けるツール。',
    url: '/wakeya/',
  },
};

/** 📌 グループ分けツールの詳細を表示する */
export default function Page() {
  if (!service) return null;
  return <ServiceDetail service={service} />;
}
