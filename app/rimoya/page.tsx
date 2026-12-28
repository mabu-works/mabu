import type {Metadata} from 'next';
import {ServiceDetail} from '../../components/service-detail';
import {getServiceBySlug} from '../../lib/services';

// 📄 リモやの詳細ページ（データは lib/services.ts が正本）
const service = getServiceBySlug('rimoya');

export const metadata: Metadata = {
  title: 'リモや｜戌月まぶ',
  description:
    '共有コードとパスコードでつなぐ、画面共有・リモート操作ツール。PC側エージェントにも対応。',
  alternates: {canonical: '/rimoya/'},
  openGraph: {
    title: 'リモや｜戌月まぶ',
    description:
      '共有コードとパスコードでつなぐ、画面共有・リモート操作ツール。PC側エージェントにも対応。',
    url: '/rimoya/',
  },
};

/** 📌 リモやの詳細を表示する */
export default function Page() {
  if (!service) return null;
  return <ServiceDetail service={service} />;
}
