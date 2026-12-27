import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/data/siteConfig";
import { origin } from "@/lib/origin";
import "./globals.css";

const geist = localFont({
  src: "../node_modules/next/dist/next-devtools/server/font/geist-latin.woff2",
  variable: "--font-geist", weight: "100 900", display: "swap",
});
const mono = localFont({
  src: "../node_modules/next/dist/next-devtools/server/font/geist-mono-latin.woff2",
  variable: "--font-mono", weight: "100 900", display: "swap",
});

export const metadata: Metadata = {
  metadataBase: origin,
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    siteName: site.name, title: site.title, description: site.description,
    type: "website", locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
};

export const viewport: Viewport = { themeColor: "#0a0c0d", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={geist.variable + " " + mono.variable}><body>{children}</body></html>;
}
