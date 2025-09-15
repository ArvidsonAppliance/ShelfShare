import type { Metadata } from 'next';
import './globals.css';
import { Literata, PT_Sans } from 'next/font/google';

const literata = Literata({ subsets: ['latin'], variable: '--font-literata' });
const ptSans = PT_Sans({ subsets: ['latin'], weight: ['400','700'], variable: '--font-pt-sans' });

export const metadata: Metadata = {
  title: 'ShelfShare',
  description: 'ShelfShare — track and review books with friends',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${ptSans.variable} ${literata.variable} font-sans bg-[rgb(247,248,250)] dark:bg-[#0B0F14] text-gray-900 dark:text-gray-100`}>
        {children}
      </body>
    </html>
  );
}