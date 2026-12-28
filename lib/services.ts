// 🗂️ Webサービスのカタログと検索・絞り込みの純粋ロジック（正本）

/** 📌 サービスのカテゴリ */
export interface Category {
  id: string;
  label: string;
}

/** 📌 Webサービス1件 */
export interface Service {
  slug: string;
  category: string;
  name: string;
  description: string;
  url: string;
  urlLabel: string;
}

/** 📌 定番セクション1件 */
export interface Section {
  slug: string;
  anchor: string;
  label: string;
  description: string;
}

/** 📌 カテゴリ一覧 */
export const CATEGORIES: Category[] = [
  {
    id: 'kurashi',
    label: 'くらし・実用',
  },
  {
    id: 'gazou',
    label: '画像・投稿づくり',
  },
  {
    id: 'uranai',
    label: '占い・診断',
  },
  {
    id: 'asobi',
    label: '抽選・ゲーム・遊び',
  },
];

/** 📌 Webサービス25件 */
export const SERVICES: Service[] = [
  {
    slug: 'bosai',
    category: 'kurashi',
    name: '防災情報Web',
    description: '地震・天気をひと目で確認できる防災情報サイト。',
    url: 'https://bosai.vercel.app/',
    urlLabel: 'bosai.vercel.app',
  },
  {
    slug: 'densha',
    category: 'kurashi',
    name: '電車・新幹線の運行情報',
    description:
      '全国の電車・新幹線の運行情報をまとめて確認できる一般向け情報サイト。',
    url: 'https://densha.vercel.app/',
    urlLabel: 'densha.vercel.app',
  },
  {
    slug: 'sabasute',
    category: 'kurashi',
    name: 'サーバーステータス',
    description: '運用中の Bot サーバーの稼働状況を公開するページ。',
    url: 'https://sabasute.vercel.app/',
    urlLabel: 'sabasute.vercel.app',
  },
  {
    slug: 'rimoya',
    category: 'kurashi',
    name: 'リモや',
    description:
      '共有コードとパスコードでつなぐ、画面共有・リモート操作ツール。PC側エージェントにも対応。',
    url: 'https://rimoya.vercel.app/',
    urlLabel: 'rimoya.vercel.app',
  },
  {
    slug: 'otoya',
    category: 'kurashi',
    name: '環境音ミキサー',
    description: '雨・電車・カフェなどの音を合成して重ね掛けできる作業用BGM。',
    url: 'https://otoya.vercel.app/',
    urlLabel: 'otoya.vercel.app',
  },
  {
    slug: 'taipingu',
    category: 'kurashi',
    name: 'タイピング練習',
    description: 'ローマ字入力の速度と正確さを測るタイピングゲーム。',
    url: 'https://taipingu.vercel.app/',
    urlLabel: 'taipingu.vercel.app',
  },
  {
    slug: 'shuchuya',
    category: 'kurashi',
    name: '集中タイマー',
    description: 'ポモドーロタイマーと集中時間の記録。',
    url: 'https://shuchuya.vercel.app/',
    urlLabel: 'shuchuya.vercel.app',
  },
  {
    slug: 'qruya',
    category: 'kurashi',
    name: 'QRコードメーカー',
    description: 'URLやテキストからQRコードを作って保存できるツール。',
    url: 'https://qruya.vercel.app/',
    urlLabel: 'qruya.vercel.app',
  },
  {
    slug: 'sekiya',
    category: 'kurashi',
    name: '席替えツール',
    description: '座席表に名前をランダムで割り当てる席替えツール。',
    url: 'https://sekiya.vercel.app/',
    urlLabel: 'sekiya.vercel.app',
  },
  {
    slug: 'pasuya',
    category: 'kurashi',
    name: 'パスワード生成',
    description: '推測されにくいパスワードを端末の中だけで生成するツール。',
    url: 'https://pasuya.vercel.app/',
    urlLabel: 'pasuya.vercel.app',
  },
  {
    slug: 'miaq',
    category: 'gazou',
    name: 'Quote画像メーカー',
    description: '発言を引用風の画像にできるメーカー。',
    url: 'https://miaq.vercel.app/',
    urlLabel: 'miaq.vercel.app',
  },
  {
    slug: 'nisetsui',
    category: 'gazou',
    name: 'Fake Tweetメーカー',
    description: 'X風の投稿カード画像を作れるメーカー。',
    url: 'https://nisetsui.vercel.app/',
    urlLabel: 'nisetsui.vercel.app',
  },
  {
    slug: 'kakupro',
    category: 'gazou',
    name: '架空プロフィール生成器',
    description: 'ランダム生成したプロフィールをカード画像に。',
    url: 'https://kakupro.vercel.app/',
    urlLabel: 'kakupro.vercel.app',
  },
  {
    slug: 'dokukaki',
    category: 'gazou',
    name: 'ドキュメント書き込み',
    description: 'PDFや画像の上にペンや文字で書き込めるツール。',
    url: 'https://dokukaki.vercel.app/',
    urlLabel: 'dokukaki.vercel.app',
  },
  {
    slug: 'mozaya',
    category: 'gazou',
    name: '画像モザイク・ぼかし',
    description: '投稿前に、画像の見せたくない部分を隠せる加工ツール。',
    url: 'https://mozaya.vercel.app/',
    urlLabel: 'mozaya.vercel.app',
  },
  {
    slug: 'iropare',
    category: 'gazou',
    name: 'カラーパレット',
    description: '画像から色を抽出したり、配色を作ったりできるツール。',
    url: 'https://iropare.vercel.app/',
    urlLabel: 'iropare.vercel.app',
  },
  {
    slug: 'shindanya',
    category: 'uranai',
    name: '診断メーカー',
    description: '名前を入れて楽しむ診断。結果はカード画像で共有可能。',
    url: 'https://shindanya.vercel.app/',
    urlLabel: 'shindanya.vercel.app',
  },
  {
    slug: 'mikuji',
    category: 'uranai',
    name: 'おみくじ・今日の運勢',
    description: '日替わりの運勢とラッキーアイテム。連続訪問の記録つき。',
    url: 'https://mikuji.vercel.app/',
    urlLabel: 'mikuji.vercel.app',
  },
  {
    slug: 'wadaiya',
    category: 'asobi',
    name: '話題ガチャ',
    description: '会話のネタに困ったときの話題ガチャ。',
    url: 'https://wadaiya.vercel.app/',
    urlLabel: 'wadaiya.vercel.app',
  },
  {
    slug: 'amidaya',
    category: 'asobi',
    name: 'あみだくじメーカー',
    description: '参加者と結果を入れるだけであみだくじを自動生成。',
    url: 'https://amidaya.vercel.app/',
    urlLabel: 'amidaya.vercel.app',
  },
  {
    slug: 'ruletto',
    category: 'asobi',
    name: 'ルーレットメーカー',
    description: '項目を入れて回せる汎用ルーレット。設定の共有も可能。',
    url: 'https://ruletto.vercel.app/',
    urlLabel: 'ruletto.vercel.app',
  },
  {
    slug: 'nazoya',
    category: 'asobi',
    name: '暗号・謎解きメーカー',
    description: '暗号化ツールと、謎解き問題カードの作成。',
    url: 'https://nazoya.vercel.app/',
    urlLabel: 'nazoya.vercel.app',
  },
  {
    slug: 'chibigame',
    category: 'asobi',
    name: 'ミニゲーム集',
    description: '反射神経・色違い当て・数字記憶の3本セット。',
    url: 'https://chibigame.vercel.app/',
    urlLabel: 'chibigame.vercel.app',
  },
  {
    slug: 'kujiya',
    category: 'asobi',
    name: '抽選ツール',
    description: '参加者リストから複数人をまとめて抽選できるツール。',
    url: 'https://kujiya.vercel.app/',
    urlLabel: 'kujiya.vercel.app',
  },
  {
    slug: 'wakeya',
    category: 'asobi',
    name: 'グループ分けツール',
    description: '参加者リストをグループに自動で振り分けるツール。',
    url: 'https://wakeya.vercel.app/',
    urlLabel: 'wakeya.vercel.app',
  },
];

/** 📌 定番セクション5件 */
export const SECTIONS: Section[] = [
  {
    slug: 'about',
    anchor: 'about',
    label: 'About',
    description:
      '個人で Web サービスや Bot、アプリを作っている「まぶ」の自己紹介。',
  },
  {
    slug: 'news',
    anchor: 'news',
    label: 'お知らせ',
    description: 'まぶ個人サイトのお知らせ一覧。',
  },
  {
    slug: 'community',
    anchor: 'community',
    label: 'コミュニティ',
    description:
      '運営している Discord コミュニティ「まぶ鯖」と「夜凪鯖」の紹介。',
  },
  {
    slug: 'dev',
    anchor: 'dev',
    label: 'その他の開発',
    description:
      'Web サービス以外の開発（Discord Bot・Android アプリなど）の紹介。',
  },
  {
    slug: 'links',
    anchor: 'links',
    label: 'リンク集',
    description: 'まぶのリンク集（X・GitHub・公式サイト）。',
  },
];

/** 📌 カテゴリごとのアクセント色 */
export const CATEGORY_COLORS: Record<string, string> = {
  kurashi: '#8fd8c7',
  gazou: '#f4c2d7',
  uranai: '#c9b8f5',
  asobi: '#e8c98a',
};

/** 📌 検索対象テキストを作る */
export function serviceSearchText(service: Service): string {
  return `${service.name}${service.description}${service.urlLabel}`.toLowerCase();
}

/** 📌 カテゴリと検索語に一致するか */
export function matchesService(
  service: Service,
  filter: string,
  query?: string,
): boolean {
  const q = (query ?? '').trim().toLowerCase();
  return (
    (filter === 'all' || service.category === filter) &&
    (q === '' || serviceSearchText(service).includes(q))
  );
}

/** 📌 表示対象をカテゴリごとにまとめる */
export function groupVisibleServices(
  services: Service[],
  filter: string,
  query?: string,
): {
  groups: Array<{category: Category; services: Service[]}>;
  visibleCount: number;
} {
  const groups: Array<{category: Category; services: Service[]}> = [];
  let visibleCount = 0;
  for (const category of CATEGORIES) {
    const visible = services.filter(
      s => s.category === category.id && matchesService(s, filter, query),
    );
    if (visible.length > 0) {
      groups.push({category, services: visible});
      visibleCount += visible.length;
    }
  }
  return {groups, visibleCount};
}

/** 📌 slugからサービスを引く */
export function getServiceBySlug(slug: string): Service | undefined {
  return SERVICES.find(s => s.slug === slug);
}

/** 📌 カテゴリIDから表示名を引く */
export function categoryLabel(id: string): string {
  const c = CATEGORIES.find(x => x.id === id);
  return c ? c.label : id;
}

/** 📌 前後のサービス */
export function getServiceNeighbors(
  slug: string,
):
  | {service: Service; prev: Service | undefined; next: Service | undefined}
  | undefined {
  const i = SERVICES.findIndex(s => s.slug === slug);
  if (i < 0) return undefined;
  return {
    service: SERVICES[i],
    prev: i > 0 ? SERVICES[i - 1] : undefined,
    next: i < SERVICES.length - 1 ? SERVICES[i + 1] : undefined,
  };
}

/** 📌 同カテゴリの関連サービス（自分を除き最大3件） */
export function getRelatedServices(service: Service): Service[] {
  return SERVICES.filter(
    s => s.category === service.category && s.slug !== service.slug,
  ).slice(0, 3);
}

/** 📌 slugから定番セクションを引く */
export function getSectionBySlug(slug: string): Section | undefined {
  return SECTIONS.find(s => s.slug === slug);
}
