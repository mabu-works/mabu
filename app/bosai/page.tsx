import type {Metadata} from 'next';
import {ServiceDetail} from '../../components/service-detail';
import {getServiceBySlug} from '../../lib/services';

// 📄 防災情報Webの詳細ページ（データは lib/services.ts が正本）
const service = getServiceBySlug('bosai');

export const metadata: Metadata = {
  title: '防災情報Web｜戌月まぶ',
  description: '地震・天気をひと目で確認できる防災情報サイト。',
  alternates: {canonical: '/bosai/'},
  openGraph: {
    title: '防災情報Web｜戌月まぶ',
    description: '地震・天気をひと目で確認できる防災情報サイト。',
    url: '/bosai/',
  },
};

/** 📌 防災情報Webの詳細を表示する */
export default function Page() {
  if (!service) return null;
  return <ServiceDetail service={service} />;
}
