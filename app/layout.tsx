import type { Metadata } from "next";
import { Lato, Open_Sans } from "next/font/google";
import { SITE_INFO } from "@/constants/site";
import "./globals.css";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-open-sans",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${SITE_INFO.name} | ${SITE_INFO.tagline}`,
  description: SITE_INFO.description,
  keywords: [
    "Gtech It World",
    "Software Development",
    "Web Development",
    "Mobile App Development",
    "Bulk SMS",
    "CCTV Security Products",
    "Domain and Hosting",
    "SEO",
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
      className={`${openSans.variable} ${lato.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
