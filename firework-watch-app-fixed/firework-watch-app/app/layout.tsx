import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Firework Watch',
  description: 'Know before the bangs begin.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
