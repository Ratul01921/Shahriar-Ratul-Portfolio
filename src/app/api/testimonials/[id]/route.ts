import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import connectToDatabase from "@/lib/mongodb";
import Testimonial from "@/models/Testimonial";
import { getSession } from "@/lib/auth";
import { isValidObjectId, revalidatePortfolio, stripImmutableFields } from "@/lib/apiUtils";

const testimonialUpdateSchema = z.object({
  clientName: z.string().min(1, "Client name is required").optional(),
  designation: z.string().optional(),
  company: z.string().optional(),
  quote: z.string().min(1, "Quote is required").optional(),
  clientPhoto: z.string().optional(),
  clientPhotoPublicId: z.string().optional(),
  rating: z.number().min(1).max(5).optional(),
  displayOrder: z.number().optional(),
  isPublished: z.boolean().optional(),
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
      return NextResponse.json({ success: false, message: "Invalid testimonial ID" }, { status: 400 });
    }

    const rawBody = stripImmutableFields(await req.json());
    const validation = testimonialUpdateSchema.safeParse(rawBody);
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

    const updated = await Testimonial.findByIdAndUpdate(id, validation.data, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return NextResponse.json({ success: false, message: "Testimonial not found" }, { status: 404 });
    }

    revalidatePortfolio();

    return NextResponse.json({ success: true, testimonial: updated });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message || "Error updating testimonial" }, { status: 500 });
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
      return NextResponse.json({ success: false, message: "Invalid testimonial ID" }, { status: 400 });
    }

    const db = await connectToDatabase();
    if (!db) {
      return NextResponse.json({ success: false, message: "Database unavailable" }, { status: 503 });
    }

    const deleted = await Testimonial.findByIdAndDelete(id);

    if (!deleted) {
      return NextResponse.json({ success: false, message: "Testimonial not found" }, { status: 404 });
    }

    revalidatePortfolio();

    return NextResponse.json({ success: true, message: "Testimonial deleted successfully" });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message || "Error deleting testimonial" }, { status: 500 });
  }
}
