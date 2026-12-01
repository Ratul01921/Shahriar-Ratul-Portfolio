import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import connectToDatabase from "@/lib/mongodb";
import WebsiteSettings from "@/models/WebsiteSettings";
import { getSession } from "@/lib/auth";
import { DEFAULT_WEBSITE_SETTINGS } from "@/lib/defaultData";
import { revalidatePortfolio, stripImmutableFields } from "@/lib/apiUtils";

const settingsUpdateSchema = z.object({
  siteTitle: z.string().min(1).optional(),
  siteDescription: z.string().min(1).optional(),
  headline: z.string().min(1).optional(),
  subheadline: z.string().min(1).optional(),
  shortBio: z.string().optional(),
  fullBio: z.string().optional(),
  profileImage: z.string().optional(),
  profileImagePublicId: z.string().optional(),
  location: z.string().optional(),
  email: z.string().optional(),
  phone: z.string().optional(),
  githubUrl: z.string().optional(),
  linkedinUrl: z.string().optional(),
  resumeUrl: z.string().optional(),
  isAvailableForHire: z.boolean().optional(),
  availabilityStatusText: z.string().optional(),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
  keywords: z.array(z.string()).optional(),
  sectionVisibility: z
    .object({
      about: z.boolean().optional(),
      skills: z.boolean().optional(),
      experience: z.boolean().optional(),
      education: z.boolean().optional(),
      projects: z.boolean().optional(),
      services: z.boolean().optional(),
      aiJourney: z.boolean().optional(),
      testimonials: z.boolean().optional(),
      contact: z.boolean().optional(),
    })
    .optional(),
});

export async function GET() {
  try {
    const db = await connectToDatabase();
    if (!db) {
      return NextResponse.json({
        success: true,
        settings: DEFAULT_WEBSITE_SETTINGS,
        offline: true,
      });
    }

    let settings = await WebsiteSettings.findOne().lean();

    if (!settings) {
      const created = await WebsiteSettings.create(DEFAULT_WEBSITE_SETTINGS);
      settings = created.toObject();
    }

    return NextResponse.json({ success: true, settings });
  } catch {
    return NextResponse.json({ success: false, message: "Failed to fetch website settings" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    const rawBody = stripImmutableFields(await req.json());
    const validation = settingsUpdateSchema.safeParse(rawBody);
    if (!validation.success) {
      return NextResponse.json(
        { success: false, message: validation.error.issues[0]?.message || "Validation error" },
        { status: 400 }
      );
    }

    const db = await connectToDatabase();
    if (!db) {
      return NextResponse.json({ success: false, message: "Database unavailable" }, { status: 503 });
    }

    const updated = await WebsiteSettings.findOneAndUpdate({}, validation.data, {
      new: true,
      upsert: true,
      runValidators: true,
    });

    revalidatePortfolio();

    return NextResponse.json({ success: true, settings: updated });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to update website settings" },
      { status: 500 }
    );
  }
}
