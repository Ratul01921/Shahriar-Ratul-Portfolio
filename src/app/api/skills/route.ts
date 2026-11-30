import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import connectToDatabase from "@/lib/mongodb";
import Skill from "@/models/Skill";
import { getSession } from "@/lib/auth";

const skillSchema = z.object({
  name: z.string().min(1, "Skill name is required"),
  category: z.enum([
    "Frontend Development",
    "Backend Development",
    "Database",
    "Shopify Development",
    "Tools & Technologies",
    "AI & Automation",
  ]),
  icon: z.string().optional().default(""),
  proficiencyLevel: z.string().optional().default(""),
  displayOrder: z.number().default(0),
  isEnabled: z.boolean().default(true),
});

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const isAdmin = searchParams.get("admin") === "true";

    await connectToDatabase();

    const query: any = {};
    if (!isAdmin) {
      query.isEnabled = true;
    }

    const skills = await Skill.find(query).sort({ displayOrder: 1, createdAt: 1 }).lean();
    return NextResponse.json({ success: true, skills });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: "Failed to fetch skills" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const validation = skillSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { success: false, message: validation.error.issues[0]?.message || "Validation error" },
        { status: 400 }
      );
    }

    await connectToDatabase();
    const skill = await Skill.create(validation.data);
    return NextResponse.json({ success: true, skill }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to create skill" },
      { status: 500 }
    );
  }
}

