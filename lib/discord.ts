// 💬 公開Discordサーバーの人数（招待API・キー不要、サーバー側で再検証）

/** 📌 公開サーバー1件 */
export interface DiscordServer {
  name: string;
  invite: string;
}

/** 📌 人数を表示する公開サーバー */
export const DISCORD_SERVERS: DiscordServer[] = [
  {name: 'まぶ鯖', invite: 'GKkW4wCAVp'},
  {name: 'Strelitzia', invite: '3qGU3DtkQT'},
  {name: '流星群', invite: 'gShkRaJE2z'},
  {name: '趣味持ちの集まり', invite: 'UFphBSwDXJ'},
];

/** 📌 人数表示1件（取得できない場合は label が null） */
export interface DiscordCount {
  name: string;
  label: string | null;
}

/** 📌 招待APIから人数表示を作る。失敗時は表示自体を出さない */
export async function getDiscordCounts(): Promise<DiscordCount[]> {
  return Promise.all(
    DISCORD_SERVERS.map(async server => {
      try {
        const res = await fetch(
          `https://discord.com/api/v10/invites/${server.invite}?with_counts=true`,
          {next: {revalidate: 6 * 60 * 60}},
        );
        if (!res.ok) throw new Error(String(res.status));
        const data = (await res.json()) as Record<string, unknown>;
        const total = data.approximate_member_count;
        const online = data.approximate_presence_count;
        if (typeof total !== 'number') return {name: server.name, label: null};
        return {
          name: server.name,
          label:
            `メンバー約${total}人` +
            (typeof online === 'number' ? `・オンライン約${online}人` : ''),
        };
      } catch {
        // 💡 取得できない場合は人数表示を出さない
        return {name: server.name, label: null};
      }
    }),
  );
}
