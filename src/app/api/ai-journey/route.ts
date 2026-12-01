import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import connectToDatabase from "@/lib/mongodb";
import AIJourney from "@/models/AIJourney";
import { getSession } from "@/lib/auth";
import { revalidatePortfolio } from "@/lib/apiUtils";

const aiJourneySchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  category: z.enum([
    "AI Applications",
    "AI Agent Workflows",
    "API Integrations",
    "Intelligent Automation",
    "Experiments & Research",
  ]),
  technologies: z.array(z.string()).default([]),
  imageUrl: z.string().optional().default(""),
  imagePublicId: z.string().optional().default(""),
  externalLink: z.string().optional().default(""),
  date: z.string().min(1, "Date is required"),
  isPublished: z.boolean().default(true),
  displayOrder: z.number().default(0),
});

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const wantsAdmin = searchParams.get("admin") === "true";

    const db = await connectToDatabase();
    if (!db) {
      return NextResponse.json({ success: true, items: [], offline: true });
    }

    let isAdmin = false;
    if (wantsAdmin) {
      const session = await getSession();
      if (!session) {
        return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
      }
      isAdmin = true;
    }

    const query: Record<string, unknown> = {};
    if (!isAdmin) {
      query.isPublished = true;
    }

    const items = await AIJourney.find(query).sort({ displayOrder: 1, createdAt: -1 }).lean();
    return NextResponse.json({ success: true, items });
  } catch {
    return NextResponse.json({ success: false, message: "Failed to fetch AI Journey items" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const validation = aiJourneySchema.safeParse(body);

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

    const item = await AIJourney.create(validation.data);
    revalidatePortfolio();

    return NextResponse.json({ success: true, item }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to create AI Journey item" },
      { status: 500 }
    );
  }
}
