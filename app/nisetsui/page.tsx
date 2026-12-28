import type {Metadata} from 'next';
import {ServiceDetail} from '../../components/service-detail';
import {getServiceBySlug} from '../../lib/services';

// 📄 Fake Tweetメーカーの詳細ページ（データは lib/services.ts が正本）
const service = getServiceBySlug('nisetsui');

export const metadata: Metadata = {
  title: 'Fake Tweetメーカー｜戌月まぶ',
  description: 'X風の投稿カード画像を作れるメーカー。',
  alternates: {canonical: '/nisetsui/'},
  openGraph: {
    title: 'Fake Tweetメーカー｜戌月まぶ',
    description: 'X風の投稿カード画像を作れるメーカー。',
    url: '/nisetsui/',
  },
};

/** 📌 Fake Tweetメーカーの詳細を表示する */
export default function Page() {
  if (!service) return null;
  return <ServiceDetail service={service} />;
}
