import type {Metadata} from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
});

export const metadata: Metadata = {
  title: 'Vasupujya Dental | Best Pediatric Dentist in Ahmedabad',
  description: 'Vasupujya Dental (વાસુપૂજ્ય ડેન્ટલ) - Ahmedabad\'s trusted pediatric dental clinic. Creating healthy smiles for happy childhoods with painless and gentle care.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
