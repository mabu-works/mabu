import type {Metadata} from 'next';
import {ServiceDetail} from '../../components/service-detail';
import {getServiceBySlug} from '../../lib/services';

// 📄 画像モザイク・ぼかしの詳細ページ（データは lib/services.ts が正本）
const service = getServiceBySlug('mozaya');

export const metadata: Metadata = {
  title: '画像モザイク・ぼかし｜戌月まぶ',
  description: '投稿前に、画像の見せたくない部分を隠せる加工ツール。',
  alternates: {canonical: '/mozaya/'},
  openGraph: {
    title: '画像モザイク・ぼかし｜戌月まぶ',
    description: '投稿前に、画像の見せたくない部分を隠せる加工ツール。',
    url: '/mozaya/',
  },
};

/** 📌 画像モザイク・ぼかしの詳細を表示する */
export default function Page() {
  if (!service) return null;
  return <ServiceDetail service={service} />;
}
