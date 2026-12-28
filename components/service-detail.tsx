// 📄 Webサービス詳細ページ（データは lib/services.ts が正本）
import Link from 'next/link';
import type {CSSProperties} from 'react';
import {
  CATEGORY_COLORS,
  SERVICES,
  categoryLabel,
  getRelatedServices,
  type Service,
} from '../lib/services';

/** 📌 サービス詳細を表示する */
export function ServiceDetail({service}: {service: Service}) {
  const label = categoryLabel(service.category);
  const accent = CATEGORY_COLORS[service.category] || '#f4c2d7';
  const related = getRelatedServices(service);
  const index = SERVICES.findIndex(s => s.slug === service.slug);
  const prev = SERVICES[(index - 1 + SERVICES.length) % SERVICES.length];
  const next = SERVICES[(index + 1) % SERVICES.length];
  return (
    <main className="wrap" id="main">
      <nav className="crumb" aria-label="パンくず">
        <Link href="/">トップ</Link>
        <span>›</span>
        <Link href="/#services">Webサービス</Link>
        <span>›</span>
        <span>{label}</span>
        <span>›</span>
        <span aria-current="page">{service.name}</span>
      </nav>
      <div className="detail-hero">
        <div className="moon-wrap" aria-hidden="true">
          <div className="moon"></div>
        </div>
        <p className="cat" style={{'--acc': accent} as CSSProperties}>
          {label}
        </p>
        <h1>{service.name}</h1>
        <p className="desc">{service.description}</p>
        <div className="hero-cta">
          <a className="btn" href={service.url} target="_blank" rel="noopener">
            サイトを開く ↗
          </a>
          <Link className="btn sub" href="/#services">
            一覧へ戻る
          </Link>
        </div>
        <div className="meta">
          <div>
            <span>カテゴリ</span>
            <b>{label}</b>
          </div>
          <div>
            <span>URL</span>
            <b>{service.urlLabel}</b>
          </div>
          <div>
            <span>利用方法</span>
            <b>ブラウザのみ・登録不要</b>
          </div>
        </div>
      </div>
      <section style={{paddingTop: '10px'}}>
        <div className="sec-head">
          <span className="sec-no">同カテゴリ</span>
          <h2>
            あわせてどうぞ<span className="en">RELATED</span>
          </h2>
        </div>
        <div className="sec-rule"></div>
        <div className="rel-grid">
          {related.map(rel => (
            <Link
              key={rel.slug}
              className="card"
              href={`/${rel.slug}/`}
              style={{'--acc': accent} as CSSProperties}
            >
              <span className="cat">{categoryLabel(rel.category)}</span>
              <h3>{rel.name}</h3>
              <p>{rel.description}</p>
              <span className="foot">
                <span className="url">{rel.urlLabel}</span>
                <span className="more">詳細 →</span>
              </span>
            </Link>
          ))}
        </div>
        <nav className="pager" aria-label="前後のサービス">
          <Link href={`/${prev.slug}/`}>
            <small>← 前のサービス</small>
            <span className="t">{prev.name}</span>
          </Link>
          <Link className="next" href={`/${next.slug}/`}>
            <small>次のサービス →</small>
            <span className="t">{next.name}</span>
          </Link>
        </nav>
      </section>
    </main>
  );
}
