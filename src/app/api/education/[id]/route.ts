import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import connectToDatabase from "@/lib/mongodb";
import Education from "@/models/Education";
import { getSession } from "@/lib/auth";
import { isValidObjectId, revalidatePortfolio, stripImmutableFields } from "@/lib/apiUtils";

const educationUpdateSchema = z.object({
  degree: z.string().min(1, "Degree is required").optional(),
  institution: z.string().min(1, "Institution is required").optional(),
  location: z.string().optional(),
  startYear: z.string().min(1, "Start year is required").optional(),
  endYear: z.string().optional(),
  isCurrentlyStudying: z.boolean().optional(),
  result: z.string().optional(),
  description: z.string().optional(),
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
      return NextResponse.json({ success: false, message: "Invalid education ID" }, { status: 400 });
    }

    const rawBody = stripImmutableFields(await req.json());
    const validation = educationUpdateSchema.safeParse(rawBody);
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

    const updated = await Education.findByIdAndUpdate(id, validation.data, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return NextResponse.json({ success: false, message: "Education record not found" }, { status: 404 });
    }

    revalidatePortfolio();

    return NextResponse.json({ success: true, education: updated });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message || "Error updating education" }, { status: 500 });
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
      return NextResponse.json({ success: false, message: "Invalid education ID" }, { status: 400 });
    }

    const db = await connectToDatabase();
    if (!db) {
      return NextResponse.json({ success: false, message: "Database unavailable" }, { status: 503 });
    }

    const deleted = await Education.findByIdAndDelete(id);

    if (!deleted) {
      return NextResponse.json({ success: false, message: "Education record not found" }, { status: 404 });
    }

    revalidatePortfolio();

    return NextResponse.json({ success: true, message: "Education record deleted successfully" });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message || "Error deleting education" }, { status: 500 });
  }
}
