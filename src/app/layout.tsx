import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Chris Maffei | Frontend Engineer',
  description: 'Chris Maffei — frontend engineer building thoughtful, interactive digital experiences.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
