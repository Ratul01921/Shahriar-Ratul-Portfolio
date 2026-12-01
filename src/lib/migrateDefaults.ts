import mongoose from "mongoose";
import WebsiteSettings from "@/models/WebsiteSettings";
import Project from "@/models/Project";
import Skill from "@/models/Skill";
import Experience from "@/models/Experience";
import Education from "@/models/Education";
import Service from "@/models/Service";
import AIJourney from "@/models/AIJourney";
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

const MIGRATION_KEY = "portfolio_defaults_v1";

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export interface MigrationSummary {
  ran: boolean;
  inserted: {
    websiteSettings: number;
    projects: number;
    skills: number;
    experiences: number;
    educations: number;
    services: number;
    aiJourney: number;
  };
  preserved: {
    websiteSettings: number;
    projects: number;
    skills: number;
    experiences: number;
    educations: number;
    services: number;
    aiJourney: number;
  };
}

let inFlightMigration: Promise<MigrationSummary> | null = null;

/**
 * Safely and idempotently migrates legitimate default portfolio content into MongoDB.
 * Uses atomic $setOnInsert upserts and an upfront migration marker so concurrent requests
 * never create duplicate records, and items deleted later in Admin stay deleted.
 */
export async function ensureDefaultsMigrated(options?: {
  forceCheck?: boolean;
}): Promise<MigrationSummary> {
  if (!options?.forceCheck && inFlightMigration) {
    return inFlightMigration;
  }

  const run = async (): Promise<MigrationSummary> => {
    const emptySummary: MigrationSummary = {
      ran: false,
      inserted: {
        websiteSettings: 0,
        projects: 0,
        skills: 0,
        experiences: 0,
        educations: 0,
        services: 0,
        aiJourney: 0,
      },
      preserved: {
        websiteSettings: 0,
        projects: 0,
        skills: 0,
        experiences: 0,
        educations: 0,
        services: 0,
        aiJourney: 0,
      },
    };

    if (mongoose.connection.readyState !== 1 || !mongoose.connection.db) {
      return emptySummary;
    }

    const migrationsCol = mongoose.connection.db.collection("migrations");

    if (!options?.forceCheck) {
      // Atomically claim the migration slot so parallel Next.js workers/SSR requests don't race
      const claim = await migrationsCol.updateOne(
        { key: MIGRATION_KEY },
        {
          $setOnInsert: {
            key: MIGRATION_KEY,
            status: "running",
            startedAt: new Date(),
          },
        },
        { upsert: true }
      );

      if (claim.upsertedCount === 0) {
        return emptySummary;
      }
    }

    const summary: MigrationSummary = {
      ...emptySummary,
      ran: true,
    };

    // 1. Website Settings (create if absent; otherwise backfill only undefined fields)
    const existingSettings = await WebsiteSettings.findOne();
    if (!existingSettings) {
      await WebsiteSettings.create(DEFAULT_WEBSITE_SETTINGS);
      summary.inserted.websiteSettings = 1;
    } else {
      const backfill: Record<string, unknown> = {};
      const existingObj = existingSettings.toObject() as unknown as Record<string, unknown>;
      for (const [key, defaultVal] of Object.entries(DEFAULT_WEBSITE_SETTINGS)) {
        const currentVal = existingObj[key];
        if (currentVal === undefined || currentVal === null) {
          backfill[key] = defaultVal;
        }
      }
      if (!existingSettings.sectionVisibility) {
        backfill.sectionVisibility = { ...DEFAULT_SECTION_VISIBILITY };
      }
      if (Object.keys(backfill).length > 0) {
        await WebsiteSettings.updateOne({ _id: existingSettings._id }, { $set: backfill });
      }
      summary.preserved.websiteSettings = 1;
    }

    // 2. Projects (atomic $setOnInsert or case-insensitive check)
    for (const item of DEFAULT_PROJECTS) {
      const res = await Project.updateOne(
        {
          $or: [
            { slug: item.slug },
            { title: { $regex: new RegExp(`^${escapeRegex(item.title)}$`, "i") } },
          ],
        },
        { $setOnInsert: item },
        { upsert: true }
      );
      if (res.upsertedCount > 0) {
        summary.inserted.projects += 1;
      } else {
        summary.preserved.projects += 1;
      }
    }

    // 3. Skills
    for (const item of DEFAULT_SKILLS) {
      const res = await Skill.updateOne(
        {
          name: { $regex: new RegExp(`^${escapeRegex(item.name)}$`, "i") },
          category: item.category,
        },
        { $setOnInsert: item },
        { upsert: true }
      );
      if (res.upsertedCount > 0) {
        summary.inserted.skills += 1;
      } else {
        summary.preserved.skills += 1;
      }
    }

    // 4. Experiences
    for (const item of DEFAULT_EXPERIENCES) {
      const res = await Experience.updateOne(
        {
          title: { $regex: new RegExp(`^${escapeRegex(item.title)}$`, "i") },
          company: { $regex: new RegExp(`^${escapeRegex(item.company)}$`, "i") },
        },
        { $setOnInsert: item },
        { upsert: true }
      );
      if (res.upsertedCount > 0) {
        summary.inserted.experiences += 1;
      } else {
        summary.preserved.experiences += 1;
      }
    }

    // 5. Educations
    for (const item of DEFAULT_EDUCATIONS) {
      const res = await Education.updateOne(
        {
          degree: { $regex: new RegExp(`^${escapeRegex(item.degree)}$`, "i") },
          institution: { $regex: new RegExp(`^${escapeRegex(item.institution)}$`, "i") },
        },
        { $setOnInsert: item },
        { upsert: true }
      );
      if (res.upsertedCount > 0) {
        summary.inserted.educations += 1;
      } else {
        summary.preserved.educations += 1;
      }
    }

    // 6. Services
    for (const item of DEFAULT_SERVICES) {
      const res = await Service.updateOne(
        {
          title: { $regex: new RegExp(`^${escapeRegex(item.title)}$`, "i") },
        },
        { $setOnInsert: item },
        { upsert: true }
      );
      if (res.upsertedCount > 0) {
        summary.inserted.services += 1;
      } else {
        summary.preserved.services += 1;
      }
    }

    // 7. AI Journey
    for (const item of DEFAULT_AI_JOURNEY) {
      const res = await AIJourney.updateOne(
        {
          title: { $regex: new RegExp(`^${escapeRegex(item.title)}$`, "i") },
        },
        { $setOnInsert: item },
        { upsert: true }
      );
      if (res.upsertedCount > 0) {
        summary.inserted.aiJourney += 1;
      } else {
        summary.preserved.aiJourney += 1;
      }
    }

    await migrationsCol.updateOne(
      { key: MIGRATION_KEY },
      {
        $set: {
          key: MIGRATION_KEY,
          status: "completed",
          completedAt: new Date(),
          lastSummary: summary,
        },
      },
      { upsert: true }
    );

    return summary;
  };

  if (options?.forceCheck) {
    return run();
  }

  inFlightMigration = run().finally(() => {
    inFlightMigration = null;
  });

  return inFlightMigration;
}
