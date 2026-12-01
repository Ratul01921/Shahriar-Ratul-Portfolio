import dynamic from "next/dynamic";
import { getCachedPortfolioData } from "@/lib/portfolioData";
import { DEFAULT_SECTION_VISIBILITY } from "@/lib/defaultData";
import { resolveSiteUrl } from "@/lib/siteConfig";

import Navbar from "@/components/portfolio/Navbar";
import HeroSection from "@/components/portfolio/HeroSection";
import AboutSection from "@/components/portfolio/AboutSection";
import SkillsSection from "@/components/portfolio/SkillsSection";
import Footer from "@/components/portfolio/Footer";
import SmoothScrollProvider from "@/components/portfolio/SmoothScrollProvider";
import CustomCursor from "@/components/portfolio/CustomCursor";

// Below-the-fold sections remain SSR-rendered for SEO while splitting their hydration chunks
const ProjectsSection = dynamic(() => import("@/components/portfolio/ProjectsSection"));
const ServicesSection = dynamic(() => import("@/components/portfolio/ServicesSection"));
const AIJourneySection = dynamic(() => import("@/components/portfolio/AIJourneySection"));
const ExperienceEducationSection = dynamic(
  () => import("@/components/portfolio/ExperienceEducationSection")
);
const TestimonialsSection = dynamic(() => import("@/components/portfolio/TestimonialsSection"));
const ContactSection = dynamic(() => import("@/components/portfolio/ContactSection"));

export const revalidate = 300;

export default async function HomePage() {
  const data = await getCachedPortfolioData();
  const {
    settings,
    projects,
    skills,
    experiences,
    educations,
    services,
    aiJourney,
    testimonials,
  } = data;

  const visibility = settings?.sectionVisibility || DEFAULT_SECTION_VISIBILITY;
  const siteUrl = resolveSiteUrl();

  const sameAs = [settings?.githubUrl, settings?.linkedinUrl]
    .map((u) => u?.trim())
    .filter((u): u is string => Boolean(u && u.startsWith("http")));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: "MD. Shahriar Ratul",
        alternateName: ["Shahriar Ratul", "Md Shahriar Ratul"],
        url: `${siteUrl}/`,
        jobTitle: "Shopify & MERN Stack Developer",
        description:
          settings?.seoDescription ||
          settings?.siteDescription ||
          "Shopify & MERN Stack Developer building high-converting Shopify storefronts and modern Next.js/React web applications.",
        ...(settings?.profileImage ? { image: settings.profileImage } : {}),
        address: {
          "@type": "PostalAddress",
          addressLocality: "Dhaka",
          addressCountry: "BD",
        },
        worksFor: {
          "@type": "Organization",
          name: "Softvence Agency (Betopia Group)",
        },
        knowsAbout: [
          "Shopify",
          "Shopify Liquid",
          "Online Store 2.0",
          "React.js",
          "Next.js",
          "Node.js",
          "Express.js",
          "MongoDB",
          "TypeScript",
          "Tailwind CSS",
        ],
        sameAs,
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: "Shahriar Ratul | Shopify & MERN Stack Developer",
        publisher: {
          "@id": `${siteUrl}/#person`,
        },
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profilepage`,
        url: `${siteUrl}/`,
        name: "MD. Shahriar Ratul — Developer Portfolio",
        mainEntity: {
          "@id": `${siteUrl}/#person`,
        },
        isPartOf: {
          "@id": `${siteUrl}/#website`,
        },
      },
    ],
  };

  return (
    <SmoothScrollProvider>
      <CustomCursor />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-cyan-500 focus:text-slate-950 focus:font-bold focus:shadow-xl"
      >
        Skip to main content
      </a>

      <div className="relative min-h-screen bg-[#060913] text-[#e2e8f0]">
        <Navbar
          resumeUrl={settings?.resumeUrl}
          sectionVisibility={visibility}
        />

        <main id="main-content">
          <HeroSection settings={settings} />

          {visibility.about !== false && <AboutSection settings={settings} />}

          {visibility.skills !== false && <SkillsSection skills={skills} />}

          {visibility.projects !== false && <ProjectsSection projects={projects} />}

          {visibility.services !== false && <ServicesSection services={services} />}

          {visibility.aiJourney !== false && <AIJourneySection items={aiJourney} />}

          {(visibility.experience !== false || visibility.education !== false) && (
            <ExperienceEducationSection
              experiences={visibility.experience !== false ? experiences : []}
              educations={visibility.education !== false ? educations : []}
            />
          )}

          {visibility.testimonials !== false && (
            <TestimonialsSection testimonials={testimonials} />
          )}

          {visibility.contact !== false && <ContactSection settings={settings} />}
        </main>

        <Footer settings={settings} />
      </div>
    </SmoothScrollProvider>
  );
}
