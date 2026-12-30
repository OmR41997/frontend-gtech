import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SITE_INFO } from "@/constants/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${SITE_INFO.name} | Complete Security & Surveillance Solutions`,
  description: SITE_INFO.description,
  keywords: [
    "Gtech It World",
    "CCTV Camera Bilaspur",
    "Home Security Company",
    "Smart Security Products",
    "IP Camera",
    "DVR",
    "Biometric Machine",
    "Intercom System",
    "Indoor Security Product",
    "Video Door Phone",
    "VDP",
    "Security and Surveillance Solutions",
    "Software Development",
    "Web Development",
    "Bilaspur",
  ],
  authors: [{ name: SITE_INFO.name }],
  icons: {
    icon: SITE_INFO.faviconPath,
    shortcut: SITE_INFO.faviconPath,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-text">
        {children}
      </body>
    </html>
  );
}
