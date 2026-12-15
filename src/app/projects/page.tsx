import type { Metadata } from "next";
import { getCachedPortfolioData } from "@/lib/portfolioData";
import { DEFAULT_SECTION_VISIBILITY } from "@/lib/defaultData";
import Navbar from "@/components/portfolio/Navbar";
import ProjectsSection from "@/components/portfolio/ProjectsSection";
import Footer from "@/components/portfolio/Footer";
import SmoothScrollProvider from "@/components/portfolio/SmoothScrollProvider";
import CustomCursor from "@/components/portfolio/CustomCursor";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "All Projects & Storefronts | Shahriar Ratul",
  description:
    "Browse the complete collection of Shopify storefronts, MERN Stack applications, and Next.js web platforms built by MD. Shahriar Ratul.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "All Projects & Storefronts | Shahriar Ratul",
    description:
      "Browse all published Shopify storefronts, MERN Stack platforms, and Next.js web applications by MD. Shahriar Ratul.",
    url: "/projects",
  },
};

export default async function AllProjectsPage() {
  const { settings, projects } = await getCachedPortfolioData();
  const visibility = settings?.sectionVisibility || DEFAULT_SECTION_VISIBILITY;

  return (
    <SmoothScrollProvider>
      <CustomCursor />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-cyan-500 focus:text-slate-950 focus:font-bold focus:shadow-xl"
      >
        Skip to main content
      </a>

      <div className="relative min-h-screen bg-[#060913] text-[#e2e8f0] flex flex-col">
        <Navbar resumeUrl={settings?.resumeUrl} sectionVisibility={visibility} />

        <main id="main-content" className="flex-1">
          <ProjectsSection projects={projects} showAllProjects />
        </main>

        <Footer settings={settings} />
      </div>
    </SmoothScrollProvider>
  );
}
