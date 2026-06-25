import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { RoleProvider } from "@/context/RoleContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Niveli Quotation Engine",
    default: "Niveli — Design Your Dream Home Without Visiting Multiple Vendors",
  },
  description: "Submit your interior design requirements once and receive an automated, professional quotation generated from our proprietary curated internal database.",
  keywords: ["Interior Design", "Quotation SaaS", "Home Decor", "Turnkey Interiors", "Modular Kitchen Quote"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable} h-full antialiased dark`}>
      <body className="min-h-full flex flex-col bg-[#0d0d12] text-[#f4f4f6]">
        <RoleProvider>
          <Navbar />
          <main className="flex-grow flex flex-col">{children}</main>
          <Footer />
        </RoleProvider>
      </body>
    </html>
  );
}
