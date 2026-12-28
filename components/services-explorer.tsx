'use client';

// 🧩 サービスカードの生成・絞り込み・検索・お気に入り・並び替え（トップ）
import Link from 'next/link';
import {useEffect, useMemo, useState, type CSSProperties} from 'react';
import {
  CATEGORIES,
  CATEGORY_COLORS,
  SERVICES,
  groupVisibleServices,
} from '../lib/services';

/** 📌 保存済みお気に入りを読む */
function loadFavorites(): Set<string> {
  try {
    return new Set(JSON.parse(localStorage.getItem('mabu-favorites') || '[]'));
  } catch {
    return new Set();
  }
}

/** 📌 作品エクスプローラーを表示する */
export function ServicesExplorer() {
  const [filter, setFilter] = useState('all');
  const [favOnly, setFavOnly] = useState(false);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('default');
  const [listView, setListView] = useState(false);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  useEffect(() => {
    setFavorites(loadFavorites());
    try {
      if (localStorage.getItem('mabu-view') === 'list') setListView(true);
    } catch {
      // 💡 既定は格子表示
    }
  }, []);

  const items = useMemo(() => {
    const result = groupVisibleServices(SERVICES, filter, query);
    let list = result.groups.flatMap(group =>
      group.services.map(service => ({service, label: group.category.label})),
    );
    if (favOnly) list = list.filter(x => favorites.has(x.service.slug));
    if (sort === 'name') {
      list = list
        .slice()
        .sort((a, b) => a.service.name.localeCompare(b.service.name, 'ja'));
    } else if (sort === 'fav') {
      list = list
        .slice()
        .sort(
          (a, b) =>
            Number(favorites.has(b.service.slug)) -
            Number(favorites.has(a.service.slug)),
        );
    }
    return list;
  }, [filter, query, favOnly, sort, favorites]);

  const toggleFavorite = (slug: string) => {
    const next = new Set(favorites);
    if (next.has(slug)) next.delete(slug);
    else next.add(slug);
    setFavorites(next);
    try {
      localStorage.setItem('mabu-favorites', JSON.stringify([...next]));
    } catch {
      // 💡 保存できなくても画面上の切替は効かせる
    }
  };
  const setView = (list: boolean) => {
    setListView(list);
    try {
      localStorage.setItem('mabu-view', list ? 'list' : 'grid');
    } catch {
      // 💡 保存できなくても切替は効かせる
    }
  };

  return (
    <>
      <div className="tools">
        <div className="chips" role="group" aria-label="カテゴリで絞り込む">
          <button
            type="button"
            className={`chip${filter === 'all' ? ' on' : ''}`}
            data-f="all"
            aria-pressed={filter === 'all'}
            onClick={() => setFilter('all')}
          >
            すべて
          </button>
          {CATEGORIES.map(category => (
            <button
              key={category.id}
              type="button"
              className={`chip${filter === category.id ? ' on' : ''}`}
              data-f={category.id}
              aria-pressed={filter === category.id}
              onClick={() => setFilter(category.id)}
            >
              {category.label}
            </button>
          ))}
          <button
            type="button"
            className={`chip chip-fav${favOnly ? ' on' : ''}`}
            id="favFilter"
            aria-pressed={favOnly}
            onClick={() => setFavOnly(!favOnly)}
          >
            ★ お気に入り
          </button>
        </div>
        <label className="sortbox">
          <span hidden>並び替え</span>
          <select
            id="serviceSort"
            aria-label="並び替え"
            value={sort}
            onChange={e => setSort(e.target.value)}
          >
            <option value="default">おすすめ順</option>
            <option value="name">名前順</option>
            <option value="fav">お気に入り優先</option>
          </select>
        </label>
        <div className="viewtoggle" role="group" aria-label="表示形式">
          <button
            type="button"
            id="viewGrid"
            className={!listView ? 'on' : ''}
            aria-pressed={!listView}
            onClick={() => setView(false)}
          >
            格子
          </button>
          <button
            type="button"
            id="viewList"
            className={listView ? 'on' : ''}
            aria-pressed={listView}
            onClick={() => setView(true)}
          >
            一覧
          </button>
        </div>
        <label className="search">
          <span hidden>サービス名で検索</span>
          <input
            id="serviceSearch"
            type="search"
            placeholder="名前で探す"
            autoComplete="off"
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
        </label>
      </div>
      <p className="count" id="serviceCount" aria-live="polite">
        全 <b>{SERVICES.length}</b> 件中 <b>{items.length}</b> 件を表示中
        {favorites.size > 0 && <>（★ {favorites.size} 件）</>}
      </p>
      <div className={`grid${listView ? ' list-view' : ''}`} id="serviceGrid">
        {items.map(({service, label}, index) => (
          <Link
            key={service.slug}
            className="card"
            href={`/${service.slug}/`}
            style={
              {
                '--acc': CATEGORY_COLORS[service.category] || '#f4c2d7',
                '--i': String(Math.min(index, 12)),
              } as CSSProperties
            }
          >
            <span className="card-top">
              <span className="cat">{label}</span>
              <span className="card-no">
                {String(index + 1).padStart(2, '0')}
              </span>
            </span>
            <h3>{service.name}</h3>
            <p>{service.description}</p>
            <span className="foot">
              <span className="url">{service.urlLabel}</span>
              <span className="more">詳細 →</span>
            </span>
            <button
              type="button"
              className="fav-star"
              aria-pressed={favorites.has(service.slug)}
              aria-label={
                service.name +
                (favorites.has(service.slug)
                  ? 'をお気に入りから外す'
                  : 'をお気に入りに追加')
              }
              onClick={e => {
                e.preventDefault();
                e.stopPropagation();
                toggleFavorite(service.slug);
              }}
            >
              {favorites.has(service.slug) ? '★' : '☆'}
            </button>
          </Link>
        ))}
      </div>
      <p
        className={`empty${items.length === 0 ? ' show' : ''}`}
        id="serviceEmpty"
      >
        条件に合うサービスが見つかりませんでした。絞り込みを変えてみてください。
      </p>
    </>
  );
}

/** 📌 ヒーロー下部のサービス名ティッカーを表示する */
export function ServiceTicker() {
  const line = SERVICES.map(s => s.name).join('　✦　') + '　✦　';
  return (
    <div className="ticker-track" id="tickerTrack">
      <span>{line}</span>
      <span>{line}</span>
    </div>
  );
}
