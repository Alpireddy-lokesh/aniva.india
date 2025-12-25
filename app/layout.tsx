import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aniva.India - Premium Indian Ethnic Wear | Sarees & Dresses",
  description: "Discover elegant sarees and ethnic dresses for the modern Indian woman. Premium quality, timeless designs, and traditional craftsmanship.",
  keywords: "sarees, ethnic wear, indian dresses, banarasi sarees, designer sarees, ethnic fashion",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        {/* Preload critical images for instant display */}
        <link rel="preload" as="image" href="/dolly1.JPG" fetchPriority="high" />
        <link rel="preload" as="image" href="/dolly2.JPG" fetchPriority="high" />
        <link rel="preload" as="image" href="/dolly3.JPG" fetchPriority="high" />
        <link rel="preload" as="image" href="/dolly5.JPG" />
      </head>
      <body className="font-sans antialiased">
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
