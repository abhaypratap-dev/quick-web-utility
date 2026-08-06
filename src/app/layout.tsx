import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://quickzaps.net"),
  title: {
    default: "QuickZaps - Banking, Bill Payments & More",
    template: "%s | QuickZaps",
  },
  description:
    "Empower your shop with QuickZaps — offer AEPS, Banking, Money Transfer, Bill Payments, Recharge, Travel & more. Earn more while serving your local community.",
  keywords: [
    "QuickZaps",
    "AEPS",
    "Aadhaar Enabled Payment System",
    "domestic money transfer",
    "mini ATM",
    "cash withdrawal",
    "quick recharge trade",
    "mobile recharge",
    "DTH recharge",
    "bill payments",
    "travel bookings",
    "insurance",
    "ERP software",
    "financial services",
    "digital services",
    "BBPS",
    "utility payments",
  ],
  authors: [{ name: "QuickZaps Business Solution Private Limited" }],
  creator: "QuickZaps",
  publisher: "QuickZaps Business Solution Private Limited",
  openGraph: {
    title: "QuickZaps - Banking, Bill Payments & More",
    description:
      "Empower your shop with QuickZaps — offer AEPS, Banking, Money Transfer, Bill Payments, Recharge & Travel.",
    type: "website",
    url: "https://quickzaps.net",
    siteName: "QuickZaps",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "QuickZaps - Banking, Bill Payments & More",
    description:
      "Empower your shop with QuickZaps — offer AEPS, Banking, Money Transfer, Bill Payments, Recharge & Travel.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  alternates: {
    canonical: "https://quickzaps.net",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={dmSans.variable} data-scroll-behavior="smooth">
      <body style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <Header />
        <main style={{ flex: 1 }}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
