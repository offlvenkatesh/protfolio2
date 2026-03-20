import type { Metadata } from "next";
import { Manrope, Noto_Serif } from "next/font/google";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const notoSerif = Noto_Serif({
  variable: "--font-noto-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Venkatesh | The Curated Gallery",
  description: "Venkatesh portfolio - Full Stack Developer & Designer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${notoSerif.variable} antialiased selection:bg-action selection:text-white`}
    >
      <body className="font-sans text-primary min-h-screen flex flex-col bg-surface">
        <Navbar />
        <main className="flex-1 w-full max-w-7xl mx-auto px-6">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
