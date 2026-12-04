import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import { companyData } from "@/lib/data";
import { Analytics } from "@vercel/analytics/next"

// Required so the CSP nonce set per-request in middleware.ts stays valid —
// a statically rendered page would bake in a stale nonce.
export const dynamic = "force-dynamic";

// Variable font: one file covers every weight the site uses.
const roboto = Roboto({
  variable: "--font-sans",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  metadataBase: new URL(companyData.website),
  title: {
    default: companyData.seo.title,
    template: `%s | ${companyData.name}`,
  },
  description: companyData.seo.description,
  keywords: companyData.seo.keywords,
  authors: [{ name: companyData.fullName }],
  creator: companyData.fullName,
  publisher: companyData.fullName,
  robots: "index, follow",
  appleWebApp: {
    title: "Lemhauz",
  },
  openGraph: {
    title: companyData.seo.ogTitle,
    description: companyData.seo.ogDescription,
    siteName: "Lemhauz",
    locale: "sk_SK",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: companyData.seo.ogTitle,
    description: companyData.seo.ogDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sk">
      <body
        className={`${roboto.variable} antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
