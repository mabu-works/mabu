import type {Metadata} from 'next';
import {ServiceDetail} from '../../components/service-detail';
import {getServiceBySlug} from '../../lib/services';

// 📄 話題ガチャの詳細ページ（データは lib/services.ts が正本）
const service = getServiceBySlug('wadaiya');

export const metadata: Metadata = {
  title: '話題ガチャ｜戌月まぶ',
  description: '会話のネタに困ったときの話題ガチャ。',
  alternates: {canonical: '/wadaiya/'},
  openGraph: {
    title: '話題ガチャ｜戌月まぶ',
    description: '会話のネタに困ったときの話題ガチャ。',
    url: '/wadaiya/',
  },
};

/** 📌 話題ガチャの詳細を表示する */
export default function Page() {
  if (!service) return null;
  return <ServiceDetail service={service} />;
}
