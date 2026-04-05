import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/layout/Header';
import BottomNav from '@/components/layout/BottomNav';

export const metadata: Metadata = {
  title: 'あみちbot',
  description: 'あみちゃん専用パーソナルAIアドバイザー',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-dvh flex flex-col">
        <Header />
        <main className="flex-1 max-w-lg mx-auto w-full px-4 pt-4 pb-20">
          {children}
        </main>
        <BottomNav />
      </body>
    </html>
  );
}
