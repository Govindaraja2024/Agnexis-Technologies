import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Agnexis | Intelligence. Engineered for Scale.',
  description: 'Next-generation digital engineering company specializing in AI, Cloud, and Software solutions.',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased bg-zinc-950 text-white">
        {children}
      </body>
    </html>
  );
}