import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import connectToDatabase from "@/lib/mongodb";
import Education from "@/models/Education";
import { getSession } from "@/lib/auth";
import { revalidatePortfolio } from "@/lib/apiUtils";

const educationSchema = z.object({
  degree: z.string().min(1, "Degree is required"),
  institution: z.string().min(1, "Institution is required"),
  location: z.string().optional().default("Bangladesh"),
  startYear: z.string().min(1, "Start year is required"),
  endYear: z.string().optional().default(""),
  isCurrentlyStudying: z.boolean().default(false),
  result: z.string().optional().default(""),
  description: z.string().optional().default(""),
  displayOrder: z.number().default(0),
});

export async function GET() {
  try {
    const db = await connectToDatabase();
    if (!db) {
      return NextResponse.json({ success: true, educations: [], offline: true });
    }
    const educations = await Education.find().sort({ displayOrder: 1, createdAt: -1 }).lean();
    return NextResponse.json({ success: true, educations });
  } catch {
    return NextResponse.json({ success: false, message: "Failed to fetch education records" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const validation = educationSchema.safeParse(body);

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

    const education = await Education.create(validation.data);
    revalidatePortfolio();

    return NextResponse.json({ success: true, education }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to create education" },
      { status: 500 }
    );
  }
}
