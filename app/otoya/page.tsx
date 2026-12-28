import type {Metadata} from 'next';
import {ServiceDetail} from '../../components/service-detail';
import {getServiceBySlug} from '../../lib/services';

// 📄 環境音ミキサーの詳細ページ（データは lib/services.ts が正本）
const service = getServiceBySlug('otoya');

export const metadata: Metadata = {
  title: '環境音ミキサー｜戌月まぶ',
  description: '雨・電車・カフェなどの音を合成して重ね掛けできる作業用BGM。',
  alternates: {canonical: '/otoya/'},
  openGraph: {
    title: '環境音ミキサー｜戌月まぶ',
    description: '雨・電車・カフェなどの音を合成して重ね掛けできる作業用BGM。',
    url: '/otoya/',
  },
};

/** 📌 環境音ミキサーの詳細を表示する */
export default function Page() {
  if (!service) return null;
  return <ServiceDetail service={service} />;
}
