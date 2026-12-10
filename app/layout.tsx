import type { Metadata } from "next";
import "./globals.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Footer from "@/components/layout/Footer";
import localFont from "next/font/local";
import Navbar from "@/components/layout/Navbar";
import { getSiteUrl } from "@/lib/site";




const skModernist = localFont({
  src: "../public/fonts/sk-modernist-regular-webfont.woff2",
  variable: "--font-sk-modernist",
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: "YourChemist",
  description: "Healthcare treatments and pharmacy services",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={` ${skModernist.variable} antialiased`}
    >
      <head>
        <link rel="stylesheet" href="https://typekit.net" />
      </head>

      <body
        className="min-h-full flex flex-col"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
