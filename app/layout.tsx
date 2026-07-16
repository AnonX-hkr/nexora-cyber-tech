import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans } from "next/font/google";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import PageBackdrop from "@/components/page-backdrop";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-sans",
  display: "swap",
});

const description =
  "Nexora helps startups, enterprises, and institutions build secure, AI-powered digital products — engineered to protect, built to grow.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Nexora — Cybersecurity, AI & Web Development for Enterprises",
    template: "%s — Nexora",
  },
  description,
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: "Nexora — Cybersecurity, AI & Web Development for Enterprises",
    description,
    url: SITE_URL,
  },
  twitter: {
    card: "summary",
    title: "Nexora — Cybersecurity, AI & Web Development for Enterprises",
    description,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${dmSans.variable} font-body antialiased`}
      >
        <PageBackdrop />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
