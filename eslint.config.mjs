// ⚙️ ESLint設定（gts準拠。Next.jsのJSXに必要な調整だけ加える）
import gts from 'gts';

export default [
  ...gts,
  {
    files: ['**/*.tsx'],
    rules: {
      // 💡 React 19の新しいJSX変換では React import は不要
      'react/react-in-jsx-scope': 'off',
    },
  },
  {
    ignores: ['.next/**', 'node_modules/**', 'public/**'],
  },
];
