import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Site',
  description: 'Welcome to your new site',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
