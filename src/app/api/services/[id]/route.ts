import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import connectToDatabase from "@/lib/mongodb";
import Service from "@/models/Service";
import { getSession } from "@/lib/auth";
import { isValidObjectId, revalidatePortfolio, stripImmutableFields } from "@/lib/apiUtils";

const serviceUpdateSchema = z.object({
  title: z.string().min(1, "Title is required").optional(),
  description: z.string().min(1, "Description is required").optional(),
  icon: z.string().optional(),
  features: z.array(z.string()).optional(),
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
      return NextResponse.json({ success: false, message: "Invalid service ID" }, { status: 400 });
    }

    const rawBody = stripImmutableFields(await req.json());
    const validation = serviceUpdateSchema.safeParse(rawBody);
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

    const updated = await Service.findByIdAndUpdate(id, validation.data, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return NextResponse.json({ success: false, message: "Service not found" }, { status: 404 });
    }

    revalidatePortfolio();

    return NextResponse.json({ success: true, service: updated });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message || "Error updating service" }, { status: 500 });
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
      return NextResponse.json({ success: false, message: "Invalid service ID" }, { status: 400 });
    }

    const db = await connectToDatabase();
    if (!db) {
      return NextResponse.json({ success: false, message: "Database unavailable" }, { status: 503 });
    }

    const deleted = await Service.findByIdAndDelete(id);

    if (!deleted) {
      return NextResponse.json({ success: false, message: "Service not found" }, { status: 404 });
    }

    revalidatePortfolio();

    return NextResponse.json({ success: true, message: "Service deleted successfully" });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message || "Error deleting service" }, { status: 500 });
  }
}
