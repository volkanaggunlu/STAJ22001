import type { Metadata } from "next";
import { Jura } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { SidebarProvider } from "@/components/ui/sidebar";
import LeftSidebarWrapper from "./(shop)/LeftSidebarWrapper";
import FacebookPixel from "./FacebookPixel";
import { GoogleTagManager } from "@next/third-parties/google"


const jura = Jura({
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jura',
});

const siteUrl = process.env.NEXT_PUBLIC_NEXT_BASE_URL || 'http://localhost:3000'; // Your production URL

export const metadata: Metadata = {
  title: 'TechStore | Yeni başlayacaklar için Teknoloji',
  description: 'Örgüye başlamak isteyenler için örgü kitleri ve sevimli amigurumi kitleri. Örgü kit ve tariflerini incele, yeni başlayanlara uygun videolarla örgü örmeyi öğren!',
  // keywords: ['amigurumi kiti', 'örgü kiti', 'tığ kiti', 'tığ işi kiti', 'örgü seti', 'amigurumi seti', 'örgü öğren', 'amigurumi öğren', 'tığ işi öğren'], // Less important for Google now, but some still use it
  // --- Robots Meta Tag ---
  // Controls search engine indexing and crawling
  // robots: {
  //   index: true, // Allow indexing of this page
  //   follow: true, // Allow following links on this page
  //   googleBot: {
  //     index: true,
  //     follow: true,
  //     noimageindex: false, // Allow Google to index images
  //   },
  // },

  // --- Open Graph (OG) Tags for Social Sharing (Facebook, LinkedIn, etc.) ---
  openGraph: {
    title: 'Self Yarns | Yeni başlayacaklar için örgü öğrenme kitleri', // Default OG title
    description: 'Örgüye başlamak isteyenler için örgü kitleri ve sevimli amigurumi kitleri. Örgü kit ve tariflerini incele, yeni başlayanlara uygun videolarla örgü örmeyi öğren!',
    url: siteUrl, // Canonical URL of your site
    siteName: 'Self Yarns',
    images: [ // Default image(s) when shared
      {
        url: siteUrl + '/videos/shorts/pengisu-orgu-ogrenme-seti-thumbnail-lossy-85.webp', // Path to your default OG image (place in /public/images)
        // width: 1200,
        // height: 630,
        alt: 'SELF Pengisu Örgü Öğrenme Seti',
      },
    ],
    // locale: 'tr-TR', // Default locale for your site
    type: 'website', // Other types: 'article', 'profile', etc.
  },

  // --- Twitter Card Tags ---
  twitter: {
    card: 'summary_large_image', // Type of Twitter card: 'summary', 'summary_large_image', 'app', 'player'
    title: 'Self Yarns | Yeni başlayacaklar için örgü öğrenme kitleri',
    description: 'Örgüye başlamak isteyenler için örgü kitleri ve sevimli amigurumi kitleri. Örgü kit ve tariflerini incele, yeni başlayanlara uygun videolarla örgü örmeyi öğren!',
    // siteId: 'yourTwitterSiteId', // If you have one
    // creator: '@yourTwitterHandle', // Your Twitter handle
    // creatorId: 'yourTwitterCreatorId',
    images: [siteUrl + '/videos/shorts/pengisu-orgu-ogrenme-seti-thumbnail-lossy-85.webp'], // Path to your default Twitter card image (place in /public/images)
  },

  other: {
    // I do not think this helps with anything. It works by DNS records. (Google Search Console)
    'google-site-verification': 'hU5yOFz0ULQM3zXVMuWs8yPCzNeKMj-ekKhWR8Dukpc',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en">
      <body className={`${jura.variable} ${jura.className}`}>
        <SidebarProvider defaultOpen={false} >
          <main>
            <LeftSidebarWrapper />
            {children}
          </main>
        </SidebarProvider>
        <FacebookPixel />
        <Toaster />
      </body>
      <GoogleTagManager gtmId="GTM-WQPN3425" />
    </html>
  );
}
