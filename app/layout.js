import './globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'SL Engineering | Marine Compressor Valve Solutions',
  description: 'Global leaders in ISO-certified marine compressor valves and spares. Precision engineering for Sperre, Hamworthy, Hatlapa. Custom solutions available.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}