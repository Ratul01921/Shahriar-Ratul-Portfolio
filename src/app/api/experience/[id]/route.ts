import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import connectToDatabase from "@/lib/mongodb";
import Experience from "@/models/Experience";
import { getSession } from "@/lib/auth";
import { isValidObjectId, revalidatePortfolio, stripImmutableFields } from "@/lib/apiUtils";

const experienceUpdateSchema = z.object({
  title: z.string().min(1, "Job title is required").optional(),
  company: z.string().min(1, "Company is required").optional(),
  employmentType: z.string().optional(),
  location: z.string().optional(),
  startDate: z.string().min(1, "Start date is required").optional(),
  endDate: z.string().optional(),
  isCurrentRole: z.boolean().optional(),
  responsibilities: z.array(z.string()).optional(),
  technologies: z.array(z.string()).optional(),
  displayOrder: z.number().optional(),
});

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
      return NextResponse.json({ success: false, message: "Invalid experience ID" }, { status: 400 });
    }

    const rawBody = stripImmutableFields(await req.json());
    const validation = experienceUpdateSchema.safeParse(rawBody);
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

    const updated = await Experience.findByIdAndUpdate(id, validation.data, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return NextResponse.json({ success: false, message: "Experience record not found" }, { status: 404 });
    }

    revalidatePortfolio();

    return NextResponse.json({ success: true, experience: updated });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message || "Error updating experience" }, { status: 500 });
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
      return NextResponse.json({ success: false, message: "Invalid experience ID" }, { status: 400 });
    }

    const db = await connectToDatabase();
    if (!db) {
      return NextResponse.json({ success: false, message: "Database unavailable" }, { status: 503 });
    }

    const deleted = await Experience.findByIdAndDelete(id);

    if (!deleted) {
      return NextResponse.json({ success: false, message: "Experience record not found" }, { status: 404 });
    }

    revalidatePortfolio();

    return NextResponse.json({ success: true, message: "Experience record deleted successfully" });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message || "Error deleting experience" }, { status: 500 });
  }
}
