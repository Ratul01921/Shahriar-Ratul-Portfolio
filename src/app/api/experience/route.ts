import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import connectToDatabase from "@/lib/mongodb";
import Experience from "@/models/Experience";
import { getSession } from "@/lib/auth";
import { revalidatePortfolio } from "@/lib/apiUtils";

const experienceSchema = z.object({
  title: z.string().min(1, "Job title is required"),
  company: z.string().min(1, "Company is required"),
  employmentType: z.string().optional().default("Full-time"),
  location: z.string().optional().default("Dhaka, Bangladesh"),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().optional().default(""),
  isCurrentRole: z.boolean().default(false),
  responsibilities: z.array(z.string()).default([]),
  technologies: z.array(z.string()).default([]),
  displayOrder: z.number().default(0),
});

export async function GET() {
  try {
    const db = await connectToDatabase();
    if (!db) {
      return NextResponse.json({ success: true, experiences: [], offline: true });
    }
    const experiences = await Experience.find().sort({ displayOrder: 1, createdAt: -1 }).lean();
    return NextResponse.json({ success: true, experiences });
  } catch {
    return NextResponse.json({ success: false, message: "Failed to fetch experience" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const validation = experienceSchema.safeParse(body);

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

    const experience = await Experience.create(validation.data);
    revalidatePortfolio();

    return NextResponse.json({ success: true, experience }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to create experience" },
      { status: 500 }
    );
  }
}
