import type { Metadata, Viewport } from "next";
import { brand } from "@/shared/config/brand";
import localFont from "next/font/local";
import "./globals.css";

const manrope = localFont({
  src: "../assets/fonts/manrope-variable.ttf",
  variable: "--font-manrope",
  display: "swap",
  weight: "200 800",
});

export const metadata: Metadata = {
  metadataBase: new URL(brand.siteUrl),
  title: brand.seoTitle,
  description: brand.seoDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: brand.seoTitle,
    description: brand.seoDescription,
    url: "/",
    siteName: brand.name,
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: brand.seoTitle,
    description: brand.seoDescription,
    images: ["/opengraph-image"],
  },
  icons: { icon: "/icon.png" },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#000000",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body className={manrope.variable}>{children}</body>
    </html>
  );
}
