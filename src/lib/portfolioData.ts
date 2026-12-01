import { cache } from "react";
import { unstable_cache } from "next/cache";
import connectToDatabase from "@/lib/mongodb";
import { ensureDefaultsMigrated } from "@/lib/migrateDefaults";
import {
  DEFAULT_AI_JOURNEY,
  DEFAULT_EDUCATIONS,
  DEFAULT_EXPERIENCES,
  DEFAULT_PROJECTS,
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

export const PORTFOLIO_CACHE_TAG = "portfolio-data";

export const offlineFallbackData = {
  settings: DEFAULT_WEBSITE_SETTINGS,
  projects: DEFAULT_PROJECTS.map((p, idx) => ({ ...p, _id: `p${idx + 1}` })),
  skills: DEFAULT_SKILLS.map((s, idx) => ({ ...s, _id: `s${idx + 1}` })),
  experiences: DEFAULT_EXPERIENCES.map((e, idx) => ({ ...e, _id: `exp${idx + 1}` })),
  educations: DEFAULT_EDUCATIONS.map((e, idx) => ({ ...e, _id: `edu${idx + 1}` })),
  services: DEFAULT_SERVICES.map((s, idx) => ({ ...s, _id: `srv${idx + 1}` })),
  aiJourney: DEFAULT_AI_JOURNEY.map((a, idx) => ({ ...a, _id: `ai${idx + 1}` })),
  testimonials: [],
};

let migrationChecked = false;

async function fetchPortfolioFromDatabase() {
  try {
    const db = await connectToDatabase();
    if (!db) {
      return offlineFallbackData;
    }

    if (!migrationChecked) {
      await ensureDefaultsMigrated();
      migrationChecked = true;
    }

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
      WebsiteSettings.findOne().select("-__v").lean(),
      Project.find({ isPublished: true }).select("-__v").sort({ displayOrder: 1, createdAt: -1 }).lean(),
      Skill.find({ isEnabled: true }).select("-__v").sort({ displayOrder: 1, createdAt: 1 }).lean(),
      Experience.find().select("-__v").sort({ displayOrder: 1, createdAt: -1 }).lean(),
      Education.find().select("-__v").sort({ displayOrder: 1, createdAt: -1 }).lean(),
      Service.find({ isPublished: true }).select("-__v").sort({ displayOrder: 1, createdAt: 1 }).lean(),
      AIJourney.find({ isPublished: true }).select("-__v").sort({ displayOrder: 1, createdAt: -1 }).lean(),
      Testimonial.find({ isPublished: true }).select("-__v").sort({ displayOrder: 1, createdAt: -1 }).lean(),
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

    return JSON.parse(JSON.stringify(rawData)) as typeof offlineFallbackData;
  } catch (error) {
    console.warn("Portfolio data fetch error, rendering with fallback data:", error);
    return offlineFallbackData;
  }
}

const getCachedPortfolioFromNext = unstable_cache(
  fetchPortfolioFromDatabase,
  ["portfolio-public-data-v1"],
  {
    tags: [PORTFOLIO_CACHE_TAG],
    revalidate: 300,
  }
);

/**
 * Per-request memoized (React cache) + cross-request cached (Next.js Data Cache)
 * portfolio loader shared cleanly between `generateMetadata()` and `HomePage`.
 */
export const getCachedPortfolioData = cache(async () => {
  return getCachedPortfolioFromNext();
});
