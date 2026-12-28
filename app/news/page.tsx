import type {Metadata} from 'next';
import {NewsList} from '../../components/news-list';

// 📄 お知らせ｜戌月まぶのページ（旧静的ページから移行し、URLと本文を保つ）
export const metadata: Metadata = {
  title: 'お知らせ｜戌月まぶ',
  description: '戌月まぶ個人サイトのお知らせ一覧。',
  alternates: {canonical: '/news/'},
  openGraph: {
    title: 'お知らせ｜戌月まぶ',
    description: '戌月まぶ個人サイトのお知らせ一覧。',
    url: '/news/',
  },
};

/** 📌 お知らせ｜戌月まぶを表示する */
export default function NewsPage() {
  return (
    <main className="wrap" id="main">
      <nav className="crumb" aria-label="パンくず">
        <a href="/">トップ</a>
        <span>›</span>
        <span aria-current="page">お知らせ</span>
      </nav>
      <section id="news" className="reveal">
        <div className="sec-head">
          <span className="sec-no">弐</span>
          <h2>
            お知らせ<span className="en">NEWS</span>
          </h2>
        </div>
        <div className="sec-rule"></div>
        <NewsList limit={50} />
      </section>
    </main>
  );
}
