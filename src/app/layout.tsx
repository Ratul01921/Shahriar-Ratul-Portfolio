import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { Toaster } from "sonner";
import { getCachedPortfolioData } from "@/lib/portfolioData";
import { DEFAULT_WEBSITE_SETTINGS } from "@/lib/defaultData";
import { resolveSiteUrl } from "@/lib/siteConfig";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = resolveSiteUrl();
  const metadataBase = new URL(siteUrl);

  const data = await getCachedPortfolioData();
  const settings = data?.settings || DEFAULT_WEBSITE_SETTINGS;

  const rawTitle = settings.seoTitle?.trim() || settings.siteTitle?.trim();
  const title =
    !rawTitle || rawTitle === "MD. Shahriar Ratul | Portfolio"
      ? "Shahriar Ratul | Shopify & MERN Stack Developer"
      : rawTitle;

  const rawDesc = settings.seoDescription?.trim() || settings.siteDescription?.trim();
  const description =
    rawDesc ||
    "Explore the portfolio of MD. Shahriar Ratul, a Shopify and MERN Stack Developer specializing in Shopify theme development, React, Next.js, and modern web applications.";

  const keywords = Array.from(
    new Set([
      "Shahriar Ratul",
      "MD. Shahriar Ratul",
      "Shahriar Ratul Developer",
      "Shahriar Ratul Shopify Developer",
      "Shopify Developer Bangladesh",
      "MERN Stack Developer",
      "Next.js Developer",
      "Frontend Developer Bangladesh",
      ...(settings.keywords || []),
    ])
  );

  return {
    metadataBase,
    title,
    description,
    keywords,
    authors: [{ name: "MD. Shahriar Ratul", url: siteUrl }],
    creator: "MD. Shahriar Ratul",
    publisher: "MD. Shahriar Ratul",
    alternates: {
      canonical: "/",
    },
    verification: {
      google: "AI3T0re1jL66rGfaj93JoRfiKtqmoNsTt4Vie4ZC-Ys",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: siteUrl,
      siteName: "MD. Shahriar Ratul — Portfolio",
      title,
      description,
      ...(settings.profileImage
        ? {
            images: [
              {
                url: settings.profileImage,
                alt: "MD. Shahriar Ratul — Shopify & MERN Stack Developer",
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: settings.profileImage ? "summary_large_image" : "summary",
      title,
      description,
      ...(settings.profileImage ? { images: [settings.profileImage] } : {}),
    },
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`dark scroll-smooth ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#060913] text-[#e2e8f0] font-sans antialiased selection:bg-cyan-500/30 selection:text-cyan-200">
        {children}
        <Toaster position="top-right" richColors theme="dark" closeButton />
      </body>
    </html>
  );
}
