import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000';
const gaId = process.env.NEXT_PUBLIC_GA_ID;
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'BETWEEN ROOMS Guide — Release, Gameplay & PC Specs', template: '%s | BETWEEN ROOMS Guide' },
  description: 'Independent BETWEEN ROOMS guide with verified release information, a spoiler-light beginner overview, official links, and published PC requirements.',
  alternates: { canonical: '/' }, verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION },
  openGraph: { title: 'BETWEEN ROOMS Guide', description: 'Verified release details and spoiler-light guidance for the surreal psychological horror game.', type: 'website', url: '/' }, robots: { index: true, follow: true },
};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="en"><body>{children}{gaId&&<><Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive"/><Script id="google-analytics" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${gaId}');`}</Script></>}</body></html>}
