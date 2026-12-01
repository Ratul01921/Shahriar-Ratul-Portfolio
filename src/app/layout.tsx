import type { Metadata } from "next";
import { Toaster } from "sonner";
import connectToDatabase from "@/lib/mongodb";
import WebsiteSettings from "@/models/WebsiteSettings";
import { DEFAULT_WEBSITE_SETTINGS } from "@/lib/defaultData";
import "./globals.css";

function resolveSiteUrl(): URL {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "") ||
    "http://localhost:3000";
  try {
    return new URL(raw);
  } catch {
    return new URL("http://localhost:3000");
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = resolveSiteUrl();

  try {
    const db = await connectToDatabase();
    if (db) {
      const settings = await WebsiteSettings.findOne().lean();
      if (settings) {
        const title = settings.seoTitle || settings.siteTitle || DEFAULT_WEBSITE_SETTINGS.siteTitle;
        const description =
          settings.seoDescription ||
          settings.siteDescription ||
          DEFAULT_WEBSITE_SETTINGS.siteDescription;

        return {
          metadataBase: siteUrl,
          title,
          description,
          keywords:
            settings.keywords && settings.keywords.length > 0
              ? settings.keywords
              : DEFAULT_WEBSITE_SETTINGS.keywords,
          openGraph: {
            title,
            description,
            url: siteUrl,
            type: "website",
          },
        };
      }
    }
  } catch {
    // Graceful fallback to default metadata
  }

  return {
    metadataBase: siteUrl,
    title: DEFAULT_WEBSITE_SETTINGS.siteTitle,
    description: DEFAULT_WEBSITE_SETTINGS.siteDescription,
    keywords: DEFAULT_WEBSITE_SETTINGS.keywords,
    openGraph: {
      title: DEFAULT_WEBSITE_SETTINGS.siteTitle,
      description: DEFAULT_WEBSITE_SETTINGS.siteDescription,
      url: siteUrl,
      type: "website",
    },
  };
}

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
