import './globals.css';

export const metadata = {
  title: 'LULU AI STUDIO — AI Film & Visual Direction',
  description: 'AI影视导演、AI视觉创作者与品牌视觉内容创作者。',
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
