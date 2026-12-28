// 💬 公開Discordサーバーの人数（サーバー取得、失敗時は表示しない）
import {DISCORD_SERVERS, getDiscordCounts} from '../lib/discord';

/** 📌 公開サーバーの人数を表示する */
export async function DiscordCounts() {
  const counts = await getDiscordCounts();
  return (
    <ul className="discord-counts" aria-label="公開Discordサーバーの人数">
      {counts.map((count, i) => (
        <li key={count.name}>
          {count.name}{' '}
          <span
            data-discord-invite={DISCORD_SERVERS[i].invite}
            hidden={!count.label}
          >
            {count.label ?? ''}
          </span>
        </li>
      ))}
    </ul>
  );
}
