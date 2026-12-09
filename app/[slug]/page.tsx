import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/Reveal";
import { SiteChrome } from "@/components/SiteChrome";
import {
  categoryLabel,
  getServiceNeighbors,
  getStaticServiceParams,
} from "@/lib/services";

// 静的エクスポート: 用意した slug 以外は 404 にする
export const dynamicParams = false;

export function generateStaticParams() {
  return getStaticServiceParams();
}

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const neighbors = getServiceNeighbors(slug);
  if (!neighbors) return {};
  const { service } = neighbors;
  return {
    title: `${service.name}｜まぶ（Mabu）個人サイト`,
    description: service.description,
  };
}

/** Webサービスの詳細ページ（/<slug>/）。データは lib/services.ts が正本。 */
export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const neighbors = getServiceNeighbors(slug);
  if (!neighbors) notFound();
  const { service, prev, next } = neighbors;

  return (
    <SiteChrome>
        <Reveal as="section" className="section">
          <p className="detail-back">
            <Link href="/#services">← Webサービス一覧へ戻る</Link>
          </p>

          <div className="feature-box">
            <p className="detail-cat">{categoryLabel(service.category)}</p>
            <h1 className="detail-title">{service.name}</h1>
            <p>{service.description}</p>
            <p className="detail-url">
              公開先: <span className="card-url">{service.urlLabel}</span>
            </p>
            <div className="button-row">
              <a className="button" href={service.url} target="_blank" rel="noopener">
                サービスを開く
              </a>
              <Link className="button button-sub" href="/#services">
                一覧へ戻る
              </Link>
            </div>
          </div>

          <nav className="detail-nav" aria-label="前後のサービス">
            {prev ? (
              <Link className="detail-nav-link" href={`/${prev.slug}/`}>
                ← 前のサービス
                <span className="detail-nav-name">{prev.name}</span>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link className="detail-nav-link detail-nav-next" href={`/${next.slug}/`}>
                次のサービス →
                <span className="detail-nav-name">{next.name}</span>
              </Link>
            ) : (
              <span />
            )}
          </nav>
        </Reveal>
    </SiteChrome>
  );
}
