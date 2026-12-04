import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'UNIVERSE — Your AI workspace',
  description: 'One workspace for the next generation of AI tools.',
  manifest: '/manifest.json',
  themeColor: '#080a12',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
