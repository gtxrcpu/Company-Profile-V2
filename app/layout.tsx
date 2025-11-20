import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "PT. Vista Primora Nusantara | Software Development & IT Solutions",
  description: "Leading software development and IT solutions provider in Indonesia. We transform businesses through innovative technology, custom software, web & mobile applications, and cloud solutions.",
  keywords: ["software development", "IT solutions", "custom software", "web development", "mobile apps", "cloud solutions", "Indonesia"],
  authors: [{ name: "PT. Vista Primora Nusantara" }],
  openGraph: {
    title: "PT. Vista Primora Nusantara | Software Development & IT Solutions",
    description: "Leading software development and IT solutions provider in Indonesia.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

