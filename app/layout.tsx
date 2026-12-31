import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { ThemeProvider } from "@/components/theme-provider";
import { VisitCounter } from "@/components/VisitCounter";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.baseUrl),
  title: {
    default: `${siteConfig.author} - Software Engineer & Full Stack Developer`,
    template: `%s | ${siteConfig.titlePrefix}`,
  },
  description: siteConfig.metadata.description,
  keywords: siteConfig.metadata.keywords,
  authors: [{ name: siteConfig.author, url: siteConfig.baseUrl }],
  creator: siteConfig.author,
  icons: {
    icon: siteConfig.avatar,
    shortcut: siteConfig.avatar,
    apple: siteConfig.avatar,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.baseUrl,
    title: `${siteConfig.author} - Software Engineer & Full Stack Developer`,
    description: siteConfig.metadata.description,
    siteName: siteConfig.author,
    images: [
      {
        url: siteConfig.share_image,
        width: 1200,
        height: 630,
        alt: siteConfig.author,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.author} - Software Engineer & Full Stack Developer`,
    description: siteConfig.metadata.description,
    images: [siteConfig.share_image],
    creator: '@Mengseu_Thoeng',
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body
        className={`${geist.variable} antialiased font-sans`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <VisitCounter />
        </ThemeProvider>
      </body>
    </html>
  );
}
