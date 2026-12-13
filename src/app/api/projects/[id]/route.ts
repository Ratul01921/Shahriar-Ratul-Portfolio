import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import connectToDatabase from "@/lib/mongodb";
import Project from "@/models/Project";
import { getSession } from "@/lib/auth";
import { isValidObjectId, revalidatePortfolio, stripImmutableFields } from "@/lib/apiUtils";

const projectUpdateSchema = z.object({
  title: z.string().min(1, "Title is required").optional(),
  slug: z.string().min(1, "Slug cannot be empty").optional(),
  description: z.string().min(1, "Description is required").optional(),
  shortDescription: z.string().optional(),
  category: z
    .enum([
      "Shopify Development",
      "MERN Stack",
      "Next.js Applications",
      "Frontend Development",
      "AI-Powered Applications",
    ])
    .optional(),
  technologies: z.array(z.string()).optional(),
  coverImage: z.string().optional(),
  coverImagePublicId: z.string().optional(),
  screenshots: z.array(z.string()).optional(),
  liveDemoUrl: z.string().optional(),
  githubUrl: z.string().optional(),
  clientRepoUrl: z.string().optional(),
  serverRepoUrl: z.string().optional(),
  isFeatured: z.boolean().optional(),
  displayOrder: z.number().optional(),
  isPublished: z.boolean().optional(),
});

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    if (!isValidObjectId(id)) {
      return NextResponse.json({ success: false, message: "Invalid project ID" }, { status: 400 });
    }

    const db = await connectToDatabase();
    if (!db) {
      return NextResponse.json({ success: false, message: "Database unavailable" }, { status: 503 });
    }

    const project = await Project.findById(id).lean();
    if (!project) {
      return NextResponse.json({ success: false, message: "Project not found" }, { status: 404 });
    }

    if (!project.isPublished) {
      const session = await getSession();
      if (!session) {
        return NextResponse.json({ success: false, message: "Project not found" }, { status: 404 });
      }
    }

    return NextResponse.json({ success: true, project });
  } catch {
    return NextResponse.json({ success: false, message: "Error fetching project" }, { status: 500 });
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    if (!isValidObjectId(id)) {
      return NextResponse.json({ success: false, message: "Invalid project ID" }, { status: 400 });
    }

    const rawBody = stripImmutableFields(await req.json());
    const validation = projectUpdateSchema.safeParse(rawBody);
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

    const updateData = { ...validation.data };
    if (updateData.slug) {
      updateData.slug = updateData.slug.toLowerCase().trim();
      const conflict = await Project.findOne({ slug: updateData.slug, _id: { $ne: id } }).lean();
      if (conflict) {
        return NextResponse.json(
          { success: false, message: "Another project already uses this slug" },
          { status: 409 }
        );
      }
    }

    const updated = await Project.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return NextResponse.json({ success: false, message: "Project not found" }, { status: 404 });
    }

    revalidatePortfolio();

    return NextResponse.json({ success: true, project: updated });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Error updating project" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    if (!isValidObjectId(id)) {
      return NextResponse.json({ success: false, message: "Invalid project ID" }, { status: 400 });
    }

    const db = await connectToDatabase();
    if (!db) {
      return NextResponse.json({ success: false, message: "Database unavailable" }, { status: 503 });
    }

    const deleted = await Project.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ success: false, message: "Project not found" }, { status: 404 });
    }

    revalidatePortfolio();

    return NextResponse.json({ success: true, message: "Project deleted successfully" });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Error deleting project" },
      { status: 500 }
    );
  }
}
