import type {Metadata} from 'next';

// 📄 見つからないページの案内（旧404.htmlから移行）
export const metadata: Metadata = {
  title: 'ページが見つかりません｜戌月まぶ',
  description: 'お探しのページは見つかりませんでした。',
};

/** 📌 404ページを表示する */
export default function NotFound() {
  return (
    <main className="wrap" id="main">
      <div className="detail-hero">
        <div className="moon-wrap" aria-hidden="true">
          <div className="moon"></div>
        </div>
        <p className="cat">404</p>
        <h1>ページが見つかりません</h1>
        <p className="desc">
          URL が変わったか、ページが削除された可能性があります。
        </p>
        <div className="hero-cta">
          <a className="btn" href="/">
            トップページへ戻る
          </a>
        </div>
      </div>
    </main>
  );
}
