import connectToDatabase from "@/lib/mongodb";
import { ensureDefaultsMigrated } from "@/lib/migrateDefaults";
import {
  DEFAULT_AI_JOURNEY,
  DEFAULT_EDUCATIONS,
  DEFAULT_EXPERIENCES,
  DEFAULT_PROJECTS,
  DEFAULT_SECTION_VISIBILITY,
  DEFAULT_SERVICES,
  DEFAULT_SKILLS,
  DEFAULT_WEBSITE_SETTINGS,
} from "@/lib/defaultData";
import WebsiteSettings from "@/models/WebsiteSettings";
import Project from "@/models/Project";
import Skill from "@/models/Skill";
import Experience from "@/models/Experience";
import Education from "@/models/Education";
import Service from "@/models/Service";
import AIJourney from "@/models/AIJourney";
import Testimonial from "@/models/Testimonial";

import Navbar from "@/components/portfolio/Navbar";
import HeroSection from "@/components/portfolio/HeroSection";
import AboutSection from "@/components/portfolio/AboutSection";
import SkillsSection from "@/components/portfolio/SkillsSection";
import ProjectsSection from "@/components/portfolio/ProjectsSection";
import ServicesSection from "@/components/portfolio/ServicesSection";
import AIJourneySection from "@/components/portfolio/AIJourneySection";
import ExperienceEducationSection from "@/components/portfolio/ExperienceEducationSection";
import TestimonialsSection from "@/components/portfolio/TestimonialsSection";
import ContactSection from "@/components/portfolio/ContactSection";
import Footer from "@/components/portfolio/Footer";
import SmoothScrollProvider from "@/components/portfolio/SmoothScrollProvider";
import CustomCursor from "@/components/portfolio/CustomCursor";

export const dynamic = "force-dynamic";

const offlineFallbackData = {
  settings: DEFAULT_WEBSITE_SETTINGS,
  projects: DEFAULT_PROJECTS.map((p, idx) => ({ ...p, _id: `p${idx + 1}` })),
  skills: DEFAULT_SKILLS.map((s, idx) => ({ ...s, _id: `s${idx + 1}` })),
  experiences: DEFAULT_EXPERIENCES.map((e, idx) => ({ ...e, _id: `exp${idx + 1}` })),
  educations: DEFAULT_EDUCATIONS.map((e, idx) => ({ ...e, _id: `edu${idx + 1}` })),
  services: DEFAULT_SERVICES.map((s, idx) => ({ ...s, _id: `srv${idx + 1}` })),
  aiJourney: DEFAULT_AI_JOURNEY.map((a, idx) => ({ ...a, _id: `ai${idx + 1}` })),
  testimonials: [],
};

async function getPortfolioData() {
  try {
    const db = await connectToDatabase();
    if (!db) {
      return offlineFallbackData;
    }

    // Safely migrate default content once if this database hasn't been migrated yet
    await ensureDefaultsMigrated();

    const [
      dbSettings,
      dbProjects,
      dbSkills,
      dbExperiences,
      dbEducations,
      dbServices,
      dbAIJourney,
      dbTestimonials,
    ] = await Promise.all([
      WebsiteSettings.findOne().lean(),
      Project.find({ isPublished: true }).sort({ displayOrder: 1, createdAt: -1 }).lean(),
      Skill.find({ isEnabled: true }).sort({ displayOrder: 1, createdAt: 1 }).lean(),
      Experience.find().sort({ displayOrder: 1, createdAt: -1 }).lean(),
      Education.find().sort({ displayOrder: 1, createdAt: -1 }).lean(),
      Service.find({ isPublished: true }).sort({ displayOrder: 1, createdAt: 1 }).lean(),
      AIJourney.find({ isPublished: true }).sort({ displayOrder: 1, createdAt: -1 }).lean(),
      Testimonial.find({ isPublished: true }).sort({ displayOrder: 1, createdAt: -1 }).lean(),
    ]);

    const rawData = {
      settings: dbSettings || DEFAULT_WEBSITE_SETTINGS,
      projects: dbProjects || [],
      skills: dbSkills || [],
      experiences: dbExperiences || [],
      educations: dbEducations || [],
      services: dbServices || [],
      aiJourney: dbAIJourney || [],
      testimonials: dbTestimonials || [],
    };

    return JSON.parse(JSON.stringify(rawData));
  } catch (error) {
    console.warn("Portfolio data fetch error, rendering with fallback data:", error);
    return offlineFallbackData;
  }
}

export default async function HomePage() {
  const data = await getPortfolioData();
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

  return (
    <SmoothScrollProvider>
      <CustomCursor />
      <div className="relative min-h-screen bg-[#060913] text-[#e2e8f0]">
        <Navbar
          resumeUrl={settings?.resumeUrl}
          sectionVisibility={visibility}
        />

        <main>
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
