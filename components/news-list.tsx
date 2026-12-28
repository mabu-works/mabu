// 🗞️ お知らせ一覧（サーバー側で同梱データを描画する）
import {getNewsItems, newsLinkLabel} from '../lib/news';

/** 📌 お知らせ一覧を表示する */
export function NewsList({limit}: {limit?: number}) {
  const items = getNewsItems(limit);
  return (
    <>
      <ul className="news" data-news>
        {items.map(item => {
          const label = newsLinkLabel(item);
          return (
            <li key={`${item.date}-${item.text}`}>
              <time dateTime={item.date}>{item.date}</time>
              <div className="news-body">
                <p>{item.text}</p>
                {item.link && label && (
                  <a href={item.link} target="_blank" rel="noopener">
                    {label}
                  </a>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      <p className="empty news-empty" hidden={items.length !== 0}>
        お知らせはまだありません。
      </p>
    </>
  );
}
