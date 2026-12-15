import fs from "fs";
import path from "path";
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
import {
  IAIJourney,
  IEducation,
  IExperience,
  IProject,
  IService,
  IWebsiteSettings,
} from "@/types";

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

const CANONICAL_PROJECTS_BY_SLUG: Record<
  string,
  { liveDemoUrl: string; clientRepoUrl?: string; serverRepoUrl?: string }
> = {
  "srr-bazar": {
    liveDemoUrl: "https://www.srrbazar.com/",
  },
  "visa-navigator": {
    liveDemoUrl: "https://visa-navigator-623ed.web.app/",
    clientRepoUrl: "https://github.com/Ratul01921/visa-navigator-client",
    serverRepoUrl: "https://github.com/Ratul01921/visa-navigator-server",
  },
  "historical-artifacts-tracker": {
    liveDemoUrl: "https://artifacts-tracker-84d4a.web.app/",
    clientRepoUrl: "https://github.com/Ratul01921/artifacts-tracker-client",
    serverRepoUrl: "https://github.com/Ratul01921/artifacts-tracker-server",
  },
};

function isRootGithubProfile(url?: string): boolean {
  if (!url) return false;
  return url.trim().replace(/\/+$/, "").toLowerCase() === "https://github.com/ratul01921";
}

function resolveProjectImage(slug: string, dbCoverImage?: string): string {
  const safeSlug = slug.toLowerCase().replace(/[^a-z0-9-_]/g, "");
  if (safeSlug) {
    const localPath = path.join(process.cwd(), "public", "images", "projects", `${safeSlug}.png`);
    if (fs.existsSync(localPath)) {
      return `/images/projects/${safeSlug}.png`;
    }
  }
  return dbCoverImage || "";
}

function normalizeSettings(raw: Partial<IWebsiteSettings> | null): IWebsiteSettings {
  if (!raw) return DEFAULT_WEBSITE_SETTINGS;

  const cleanText = (val: string | undefined, fallback: string) => {
    if (!val) return fallback;
    if (/2\+\s*years|1,000\+/i.test(val)) return fallback;
    return val;
  };

  return {
    ...DEFAULT_WEBSITE_SETTINGS,
    ...raw,
    shortBio: cleanText(raw.shortBio, DEFAULT_WEBSITE_SETTINGS.shortBio),
    fullBio: cleanText(raw.fullBio, DEFAULT_WEBSITE_SETTINGS.fullBio),
  };
}

function normalizeProjects(projects: IProject[]): IProject[] {
  return projects
    .filter((p) => {
      if (p.slug === "zhexudai-shopify-store") return false;
      const text = `${p.title} ${p.slug} ${p.description} ${p.shortDescription || ""}`;
      return !/700\+|35,000\+|csv pipeline|product migration/i.test(text);
    })
    .map((p) => {
      const slugKey = (p.slug || "").toLowerCase().trim();
      const canonical = CANONICAL_PROJECTS_BY_SLUG[slugKey];
      return {
        ...p,
        liveDemoUrl: p.liveDemoUrl?.trim() || canonical?.liveDemoUrl || "",
        githubUrl: isRootGithubProfile(p.githubUrl) ? "" : p.githubUrl?.trim() || "",
        clientRepoUrl: p.clientRepoUrl?.trim() || canonical?.clientRepoUrl || "",
        serverRepoUrl: p.serverRepoUrl?.trim() || canonical?.serverRepoUrl || "",
        coverImage: resolveProjectImage(slugKey, p.coverImage),
      };
    });
}

function normalizeExperiences(experiences: IExperience[]): IExperience[] {
  if (!experiences || experiences.length === 0) return offlineFallbackData.experiences;
  return experiences.map((exp) => ({
    ...exp,
    responsibilities: (exp.responsibilities || []).map((r) =>
      /csv imports/i.test(r)
        ? "Managing product variant structures, collection architectures, and dynamic metafields."
        : r
    ),
  }));
}

function normalizeEducations(educations: IEducation[]): IEducation[] {
  if (!educations || educations.length === 0) return offlineFallbackData.educations;
  return educations.map((edu) => {
    const deg = edu.degree.toLowerCase();
    if (deg.includes("bsc") || edu.institution.toLowerCase().includes("northern university")) {
      return {
        ...edu,
        degree: "BSc in Computer Science and Engineering (CSE)",
        institution: "Northern University Bangladesh",
        startYear: "",
        endYear: "",
        isCurrentlyStudying: true,
        result: "Status: In progress",
        description: "",
      };
    }
    if (deg.includes("diploma") || edu.institution.toLowerCase().includes("magura")) {
      return {
        ...edu,
        degree: "Diploma in Computer Science and Technology",
        institution: "Magura Polytechnic Institute",
        startYear: "2022",
        endYear: "2026",
        isCurrentlyStudying: false,
        result: "CGPA: 3.59/4.00",
        description: "",
      };
    }
    return edu;
  });
}

function normalizeServices(services: IService[]): IService[] {
  if (!services || services.length === 0) return offlineFallbackData.services;
  return services.map((srv) => {
    if (/migration|35k\+|csv/i.test(`${srv.title} ${srv.description} ${(srv.features || []).join(" ")}`)) {
      return {
        ...srv,
        title: "Shopify Store Setup & Catalog Architecture",
        description:
          "Structured setup of Shopify product catalogs, collection hierarchies, complex variants, and storefront navigation for clean merchant management.",
        features: [
          "Collection Architecture",
          "Variant Structuring",
          "Metafield Mapping",
          "Zero Data Loss",
          "SEO URL Structuring",
        ],
      };
    }
    return srv;
  });
}

function normalizeAIJourney(items: IAIJourney[]): IAIJourney[] {
  return (items || []).map((item) => ({
    ...item,
    externalLink: isRootGithubProfile(item.externalLink) ? "" : item.externalLink || "",
    technologies: (item.technologies || []).map((t) =>
      /csv pipeline/i.test(t) ? "API Integration" : t
    ),
  }));
}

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

    const rawData = JSON.parse(
      JSON.stringify({
        settings: dbSettings || DEFAULT_WEBSITE_SETTINGS,
        projects: dbProjects || [],
        skills: dbSkills || [],
        experiences: dbExperiences || [],
        educations: dbEducations || [],
        services: dbServices || [],
        aiJourney: dbAIJourney || [],
        testimonials: dbTestimonials || [],
      })
    ) as typeof offlineFallbackData;

    return {
      settings: normalizeSettings(rawData.settings),
      projects: normalizeProjects(rawData.projects),
      skills: rawData.skills,
      experiences: normalizeExperiences(rawData.experiences),
      educations: normalizeEducations(rawData.educations),
      services: normalizeServices(rawData.services),
      aiJourney: normalizeAIJourney(rawData.aiJourney),
      testimonials: rawData.testimonials,
    };
  } catch (error) {
    console.warn("Portfolio data fetch error, rendering with fallback data:", error);
    return offlineFallbackData;
  }
}

const getCachedPortfolioFromNext = unstable_cache(
  fetchPortfolioFromDatabase,
  ["portfolio-public-data-v5"],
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
