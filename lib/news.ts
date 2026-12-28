// 📰 お知らせ（public/news.json が正本）の整形ロジックとテーマ判定
import newsData from '../public/news.json';

/** 📌 トップに表示するお知らせの件数 */
export const NEWS_LIMIT = 5;

/** 📌 テーマ保存キー */
export const THEME_STORAGE_KEY = 'mabu-theme';

/** 📌 お知らせ1件 */
export interface NewsItem {
  date: string;
  text: string;
  link?: string;
  linkLabel?: string;
}

/** 📌 お知らせとして使える形か */
export function isNewsItem(v: unknown): v is NewsItem {
  if (typeof v !== 'object' || v === null) return false;
  const item = v as Record<string, unknown>;
  return (
    typeof item.date === 'string' &&
    item.date !== '' &&
    typeof item.text === 'string' &&
    item.text !== ''
  );
}

/** 📌 お知らせデータを新しい順に整える */
export function parseNewsItems(data: unknown, limit?: number): NewsItem[] {
  const lim = limit === undefined ? NEWS_LIMIT : limit;
  if (typeof data !== 'object' || data === null) return [];
  const items = (data as Record<string, unknown>).items;
  if (!Array.isArray(items)) return [];
  return items
    .filter(isNewsItem)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
    .slice(0, lim)
    .map(item => {
      const r: NewsItem = {date: item.date, text: item.text};
      if (typeof item.link === 'string' && item.link !== '') r.link = item.link;
      if (typeof item.linkLabel === 'string' && item.linkLabel !== '') {
        r.linkLabel = item.linkLabel;
      }
      return r;
    });
}

/** 📌 同梱お知らせを整えて返す */
export function getNewsItems(limit?: number): NewsItem[] {
  return parseNewsItems(newsData, limit);
}

/** 📌 日付表示を整える */
export function formatNewsDate(date: string): string {
  return date.replace(/-/g, '/');
}

/** 📌 リンク表示名を決める */
export function newsLinkLabel(item: NewsItem): string | null {
  if (!item.link) return null;
  return item.linkLabel ?? item.link;
}

/** 📌 保存値から初期テーマを決める */
export function resolveInitialTheme(saved: string | null): 'light' | 'dark' {
  return saved === 'light' ? 'light' : 'dark';
}

/** 📌 テーマ値として有効か */
export function isTheme(v: unknown): v is 'light' | 'dark' {
  return v === 'light' || v === 'dark';
}

/** 📌 次のテーマを返す */
export function nextTheme(current: 'light' | 'dark'): 'light' | 'dark' {
  return current === 'light' ? 'dark' : 'light';
}
