import {spawnSync} from 'node:child_process';
import {existsSync, readFileSync, readdirSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

// 🧪 静的確認（構文・リンク・秘密情報・テスト存在）

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const failures = [];
const skipDirs = new Set(['.git', 'node_modules', '.vercel', '.next', 'out']);
const binaryExt =
  /\.(?:png|jpe?g|gif|webp|ico|woff2?|ttf|otf|mp3|mp4|zip|pdf)$/i;

// 🔐 秘密情報パターン（検出値は出さず、ファイルと分類だけを報告する）
const secretPatterns = [
  {category: '秘密鍵', re: /BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY/},
  {
    category: 'GitHubトークン',
    re: /ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}/,
  },
  {category: 'AWSアクセスキー', re: /AKIA[0-9A-Z]{16}/},
  {category: 'Slackトークン', re: /xox[baprs]-[A-Za-z0-9-]{10,}/},
  {
    category: 'JWT',
    re: /eyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/,
  },
  {
    category: 'Bearerトークン',
    re: /Bearer\s+([A-Za-z0-9._-]{24,})/,
    valueGroup: 1,
  },
  {
    category: '資格情報の代入',
    re: /(?:^|[^A-Za-z])(?:token|secret|password|passwd|api[_-]?key)\s*[:=]\s*["']([^"'\s]{8,})["']/i,
    valueGroup: 1,
  },
  {
    category: '環境変数形式の資格情報',
    re: /^\s*(?:export\s+)?[A-Z0-9_]*(?:PASSWORD|SECRET|TOKEN|API[_-]?KEY)[A-Z0-9_]*=([^\s#]{8,})/m,
    valueGroup: 1,
  },
  {
    category: 'Tailscaleアドレス',
    re: /\b100\.(?:6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.\d{1,3}\.\d{1,3}\b/,
  },
];
const placeholderRe =
  /^(?:\$|\{\{|<|x+$)|test|fake|example|dummy|sample|placeholder|change[-_]?me|your[-_]|choose/i;

function walk(directory) {
  const files = [];
  for (const entry of readdirSync(directory, {withFileTypes: true})) {
    if (skipDirs.has(entry.name)) continue;
    const fullPath = path.join(directory, entry.name);
    if (entry.isSymbolicLink()) {
      failures.push(`${path.relative(root, fullPath)}: symlinkは使えません`);
      continue;
    }
    if (entry.isDirectory()) files.push(...walk(fullPath));
    if (entry.isFile()) files.push(fullPath);
  }
  return files;
}

function referenceExists(baseFile, reference) {
  if (
    !reference ||
    reference.startsWith('#') ||
    /^[a-z][a-z0-9+.-]*:/i.test(reference) ||
    reference.startsWith('//')
  ) {
    return true;
  }
  let clean;
  try {
    clean = decodeURIComponent(reference.split('#')[0].split('?')[0]);
  } catch {
    return false;
  }
  if (!clean) return true;
  const candidate = clean.startsWith('/')
    ? path.join(root, clean.slice(1))
    : path.resolve(path.dirname(baseFile), clean);
  const relative = path.relative(root, candidate);
  if (relative.startsWith('..') || path.isAbsolute(relative)) return false;
  if (existsSync(candidate)) return true;
  // 💡 Next.js: public配下の静的ファイルと app配下のルートを参照先として認める
  if (
    clean.startsWith('/') &&
    existsSync(path.join(root, 'public', clean.slice(1)))
  )
    return true;
  if (
    clean.startsWith('/') &&
    existsSync(path.join(root, 'app', clean.slice(1), 'page.tsx'))
  )
    return true;
  if (clean === '/') return existsSync(path.join(root, 'app', 'page.tsx'));
  return existsSync(path.join(candidate, 'index.html'));
}

const files = walk(root);
let testFileCount = 0;

for (const file of files) {
  const relative = path.relative(root, file);
  const base = path.basename(file);
  const forbidden =
    (base.startsWith('.env') && base !== '.env.example') ||
    /\.(?:pem|key|keystore|jks|p12)$/i.test(base);
  if (forbidden) {
    failures.push(`${relative}: 秘密情報を含むファイルは置けません`);
    continue;
  }
  if (/\.(?:js|mjs|cjs)$/.test(file)) {
    const result = spawnSync(process.execPath, ['--check', file], {
      encoding: 'utf8',
    });
    if (result.status !== 0) {
      failures.push(`${relative}: 構文確認に失敗しました`);
    }
  }
  if (binaryExt.test(file)) continue;
  const text = readFileSync(file, 'utf8');
  for (const {category, re, valueGroup} of secretPatterns) {
    const match = text.match(re);
    if (!match) continue;
    if (valueGroup && placeholderRe.test(match[valueGroup])) continue;
    failures.push(`${relative}: 秘密情報パターン（${category}）`);
  }
  if (file.endsWith('.json') || file.endsWith('.webmanifest')) {
    try {
      JSON.parse(text);
    } catch {
      failures.push(`${relative}: JSONとして読めません`);
    }
  }
  if (file.endsWith('.md')) {
    // 🔗 Markdownの相対リンク切れを検査する（外部URL・アンカーは対象外）
    for (const match of text.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
      const reference = match[1].trim().replace(/^<|>$/g, '').split(/\s+/)[0];
      if (!referenceExists(file, reference)) {
        failures.push(`${relative}: 参照先がありません (${reference})`);
      }
    }
  }
  if (file.endsWith('.html') || file.endsWith('.tsx')) {
    const references = [];
    for (const match of text.matchAll(
      /\b(?:href|src)=(?:"([^"]+)"|'([^']+)')/g,
    )) {
      references.push(match[1] ?? match[2]);
    }
    for (const match of text.matchAll(/\bsrcset=(?:"([^"]+)"|'([^']+)')/g)) {
      for (const part of (match[1] ?? match[2]).split(',')) {
        references.push(part.trim().split(/\s+/)[0]);
      }
    }
    for (const reference of references) {
      if (!referenceExists(file, reference)) {
        failures.push(`${relative}: 参照先がありません (${reference})`);
      }
    }
  }
  if (/^tests\/[^/]+\.test\.(?:js|mjs)$/.test(relative)) {
    testFileCount += 1;
    if (!/\b(?:test|it)\s*\(/.test(text)) {
      failures.push(`${relative}: テストケースがありません`);
    }
  }
}

// 📌 manifestのアイコンとService Workerのprecache対象の存在確認
const manifestFile = path.join(root, 'public', 'manifest.webmanifest');
if (existsSync(manifestFile)) {
  try {
    const manifest = JSON.parse(readFileSync(manifestFile, 'utf8'));
    for (const icon of manifest.icons ?? []) {
      if (!referenceExists(manifestFile, icon.src)) {
        failures.push(
          `public/manifest.webmanifest: アイコンがありません (${icon.src})`,
        );
      }
    }
  } catch {
    failures.push('manifest.webmanifest: JSONとして読めません');
  }
}
const swFile = path.join(root, 'public', 'sw.js');
if (existsSync(swFile)) {
  const text = readFileSync(swFile, 'utf8');
  for (const match of text.matchAll(/["'](\.\/[^"']+|\/[^"']+)["']/g)) {
    const reference = match[1];
    if (reference.includes('${') || reference === '/' || reference === './')
      continue;
    if (!referenceExists(swFile, reference)) {
      failures.push(`public/sw.js: precache対象がありません (${reference})`);
    }
  }
}

if (testFileCount === 0) failures.push('tests/: テストファイルがありません');

if (failures.length > 0) {
  console.error(failures.join('\n'));
  process.exit(1);
}
console.log(
  `静的確認が完了しました（${files.length}ファイル、テスト${testFileCount}件）`,
);
