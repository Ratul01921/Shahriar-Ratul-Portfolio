import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import connectToDatabase from "@/lib/mongodb";
import Project from "@/models/Project";
import { getSession } from "@/lib/auth";

const projectSchema = z.object({
  title: z.string().min(1, "Title is required"),
  slug: z.string().optional(),
  description: z.string().min(1, "Description is required"),
  shortDescription: z.string().optional(),
  category: z.enum([
    "Shopify Development",
    "MERN Stack",
    "Next.js Applications",
    "Frontend Development",
    "AI-Powered Applications",
  ]),
  technologies: z.array(z.string()).default([]),
  coverImage: z.string().optional().default(""),
  coverImagePublicId: z.string().optional().default(""),
  screenshots: z.array(z.string()).optional().default([]),
  liveDemoUrl: z.string().optional().default(""),
  githubUrl: z.string().optional().default(""),
  isFeatured: z.boolean().default(false),
  displayOrder: z.number().default(0),
  isPublished: z.boolean().default(true),
});

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const isAdmin = searchParams.get("admin") === "true";
    const category = searchParams.get("category");
    const featured = searchParams.get("featured");

    await connectToDatabase();

    const query: any = {};
    if (!isAdmin) {
      query.isPublished = true;
    }
    if (category && category !== "All") {
      query.category = category;
    }
    if (featured === "true") {
      query.isFeatured = true;
    }

    const projects = await Project.find(query)
      .sort({ displayOrder: 1, createdAt: -1 })
      .lean();

    return NextResponse.json({ success: true, projects });
  } catch (error: any) {
    console.error("GET /api/projects error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch projects" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const validation = projectSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { success: false, message: validation.error.issues[0]?.message || "Validation error" },
        { status: 400 }
      );
    }

    await connectToDatabase();

    const data = validation.data;
    const slug =
      data.slug?.trim() ||
      data.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "") +
        "-" +
        Date.now().toString().slice(-4);

    const project = await Project.create({
      ...data,
      slug,
    });

    return NextResponse.json({ success: true, project }, { status: 201 });
  } catch (error: any) {
    console.error("POST /api/projects error:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Failed to create project" },
      { status: 500 }
    );
  }
}

