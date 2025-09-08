import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'TokenForge - Mint, Deploy, and Manage Tokens on Base',
  description: 'A platform for creators to easily generate, deploy, and manage custom tokens on the Base network, ideal for pre-sales and airdrops.',
  keywords: ['Base', 'tokens', 'ERC20', 'pre-sale', 'airdrop', 'blockchain'],
  authors: [{ name: 'TokenForge Team' }],
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
