import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import SmoothScrollProvider from '@/components/SmoothScrollProvider';
import CustomCursor from '@/components/CustomCursor';
import ChatWidget from '@/components/ChatWidget';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Ilyas Khan — Software Engineer',
  description:
    'Portfolio of Ilyas Khan, a Software Engineer crafting high-performance digital experiences.',
  keywords: ['Ilyas Khan', 'Software Engineer', 'Portfolio', 'Full Stack Developer'],
  authors: [{ name: 'Ilyas Khan' }],
  openGraph: {
    title: 'Ilyas Khan — Software Engineer',
    description: 'Portfolio of Ilyas Khan, a Software Engineer crafting high-performance digital experiences.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-slate-950 text-white font-sans antialiased selection:bg-violet-500/30 selection:text-violet-200">
        <CustomCursor />
        <ChatWidget />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
