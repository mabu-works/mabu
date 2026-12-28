import type {Metadata} from 'next';
import {ServiceDetail} from '../../components/service-detail';
import {getServiceBySlug} from '../../lib/services';

// 📄 電車・新幹線の運行情報の詳細ページ（データは lib/services.ts が正本）
const service = getServiceBySlug('densha');

export const metadata: Metadata = {
  title: '電車・新幹線の運行情報｜戌月まぶ',
  description:
    '全国の電車・新幹線の運行情報をまとめて確認できる一般向け情報サイト。',
  alternates: {canonical: '/densha/'},
  openGraph: {
    title: '電車・新幹線の運行情報｜戌月まぶ',
    description:
      '全国の電車・新幹線の運行情報をまとめて確認できる一般向け情報サイト。',
    url: '/densha/',
  },
};

/** 📌 電車・新幹線の運行情報の詳細を表示する */
export default function Page() {
  if (!service) return null;
  return <ServiceDetail service={service} />;
}
