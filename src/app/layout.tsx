import type { Metadata } from "next";
import { Toaster } from "sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: "MD. Shahriar Ratul | Shopify & MERN Stack Developer",
  description: "Personal Portfolio of MD. Shahriar Ratul — Shopify Developer, MERN Stack Developer, and AI-Adaptive Developer based in Dhaka, Bangladesh.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="min-h-screen bg-[#060913] text-[#e2e8f0] antialiased selection:bg-cyan-500/30 selection:text-cyan-200">
        {children}
        <Toaster position="top-right" richColors theme="dark" closeButton />
      </body>
    </html>
  );
}
