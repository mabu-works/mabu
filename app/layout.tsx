// 🌙 全ページ共通レイアウト（メタデータ・テーマ初期化・共通枠）
import type {Metadata, Viewport} from 'next';
import type {ReactNode} from 'react';
import {SiteChrome} from '../components/site-chrome';
import './globals.css';

/** 📌 サイト共通メタデータ */
export const metadata: Metadata = {
  metadataBase: new URL('https://mabu.vercel.app'),
  title: '戌月まぶ｜個人サイト',
  description:
    '個人で Web サービスや Bot、アプリを作っている「戌月まぶ」の個人サイト。作った Web サービスの一覧とリンク集。',
  manifest: '/manifest.webmanifest',
  icons: {
    icon: '/assets/icons/icon-192.png',
    apple: '/assets/icons/icon-192.png',
  },
  openGraph: {
    type: 'website',
    images: ['/assets/icons/icon-512.png'],
  },
  twitter: {card: 'summary'},
};

/** 📌 表示領域とテーマ色 */
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#070b20',
};

const THEME_INIT =
  'try{if(localStorage.getItem("mabu-theme")==="light"){document.documentElement.dataset.theme="light";}}catch(e){}';

/** 📌 ルートレイアウトを表示する */
export default function RootLayout({children}: {children: ReactNode}) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <head>
        <meta name="theme-color" id="themeColor" content="#070b20" />
        {/* 💡 描画前に保存テーマを反映し、ちらつきを防ぐ */}
        <script dangerouslySetInnerHTML={{__html: THEME_INIT}} />
      </head>
      <body>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
