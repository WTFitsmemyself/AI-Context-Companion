import './globals.css';
import type { Metadata } from 'next';
import Script from 'next/script';
import { Analytics } from '@vercel/analytics/react';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'AI Context Companion — 100% Free & Open Source AI Workflow Extension',
  description: '100% free, no login required. Carry clean context & coding state between Claude, ChatGPT, Gemini, and DeepSeek with local secret redaction and usage radar.',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'AI Context Companion — 100% Free & Open Source AI Workflow Extension',
    description: '100% free, no login required. Carry clean context & coding state between Claude, ChatGPT, Gemini, and DeepSeek locally.',
    url: SITE_URL,
    siteName: 'AI Context Companion',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Context Companion — 100% Free & Open Source AI Workflow Extension',
    description: '100% free, no login required. Carry clean context & coding state between Claude, ChatGPT, Gemini, and DeepSeek locally.',
  },
  verification: {
    google: '-J7LVktg0AHC5iUVVBmrO4duGbuP2q5CNo0Cnk33fu8',
  },
  icons: {
    icon: [
      { url: '/icon.png', type: 'image/png' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: [
      { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
        <Analytics />
        <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
