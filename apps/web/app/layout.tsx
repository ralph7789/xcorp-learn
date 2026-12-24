import type { Metadata } from 'next';
import { RootProvider } from 'fumadocs-ui/provider/next';
import { Inter } from 'next/font/google';
import { appName } from '@/lib/shared';
import './global.css';

const inter = Inter({ subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
  title: { default: appName, template: `%s | ${appName}` },
  description: 'Documentation, setup guides and learning paths for XCorp products.',
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-fd-background focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <RootProvider>{children}</RootProvider>
      </body>
    </html>
  );
}
