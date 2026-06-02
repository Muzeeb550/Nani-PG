import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nani Gents PG | Comfortable & Affordable Stays in Bengaluru",
  description: "A safe, clean and homely PG for working professionals and students in Bengaluru. Fully furnished rooms, free Wi-Fi, healthy meals, and 24/7 security.",
  icons: {
    icon: [
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-icon.png' },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "name": "Nani PG for Gents",
    "image": "https://nanispg.netlify.app/icon-512.png",
    "@id": "https://nanispg.netlify.app",
    "url": "https://nanispg.netlify.app",
    "telephone": "+917671968155",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Banashankari Stage 6, Srinivasapura, Ganakal Village",
      "addressLocality": "Bengaluru",
      "addressRegion": "Karnataka",
      "postalCode": "560060",
      "addressCountry": "IN"
    }
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
