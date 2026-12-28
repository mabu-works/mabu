import type {Metadata} from 'next';
import {ServiceDetail} from '../../components/service-detail';
import {getServiceBySlug} from '../../lib/services';

// 📄 ミニゲーム集の詳細ページ（データは lib/services.ts が正本）
const service = getServiceBySlug('chibigame');

export const metadata: Metadata = {
  title: 'ミニゲーム集｜戌月まぶ',
  description: '反射神経・色違い当て・数字記憶の3本セット。',
  alternates: {canonical: '/chibigame/'},
  openGraph: {
    title: 'ミニゲーム集｜戌月まぶ',
    description: '反射神経・色違い当て・数字記憶の3本セット。',
    url: '/chibigame/',
  },
};

/** 📌 ミニゲーム集の詳細を表示する */
export default function Page() {
  if (!service) return null;
  return <ServiceDetail service={service} />;
}
