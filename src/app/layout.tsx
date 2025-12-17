import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'FrontEndOS - Frontend Interview Operating System',
  description: 'Practice judgment in realistic scenarios. See how you think, not just what you know.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
