import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://vercel-swag-store.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Vercel Swag Store",
    template: "%s | Vercel Swag Store",
  },
  description:
    "Official Vercel merchandise. Premium developer apparel, accessories, and gear. Built with Next.js.",
  keywords: [
    "Vercel",
    "swag",
    "merchandise",
    "developer",
    "apparel",
    "Next.js",
    "t-shirts",
    "hoodies",
    "accessories",
  ],
  openGraph: {
    type: "website",
    siteName: "Vercel Swag Store",
    title: {
      default: "Vercel Swag Store",
      template: "%s | Vercel Swag Store",
    },
    description:
      "Official Vercel merchandise. Premium developer apparel, accessories, and gear.",
    url: SITE_URL,
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Vercel Swag Store - Official developer merchandise",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: {
      default: "Vercel Swag Store",
      template: "%s | Vercel Swag Store",
    },
    description:
      "Official Vercel merchandise. Premium developer apparel, accessories, and gear.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <Header />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
