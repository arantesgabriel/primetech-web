import type { Metadata, Viewport } from "next";
import { brand } from "@/shared/config/brand";
import "./globals.css";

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
    card: "summary",
    title: brand.seoTitle,
    description: brand.seoDescription,
  },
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
      <body>{children}</body>
    </html>
  );
}
