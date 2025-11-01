import type {Metadata} from 'next';
import {Inter} from 'next/font/google';
import './globals.css';
import Header from '@/src/shared/ui/header/Header';
import Footer from '@/src/shared/ui/footer/Footer';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'StorySpeak - AI Storytelling Assistant',
  description: 'Learn English through interactive stories with StorySpeak.',
  keywords: [
    'StorySpeak',
    'AI Storytelling',
    'Learn English',
    'Interactive Stories',
    'Language Learning',
    'English Practice',
    'Story-Based Learning',
    'AI Language Tutor',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' data-scroll-behavior='smooth'>
      <body className={`${inter.className} antialiased`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
