import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import Education from "@/models/Education";
import { getSession } from "@/lib/auth";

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
    const body = await req.json();

    await connectToDatabase();
    const updated = await Education.findByIdAndUpdate(id, body, { new: true, runValidators: true });

    if (!updated) {
      return NextResponse.json({ success: false, message: "Education record not found" }, { status: 404 });
    }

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
    await connectToDatabase();
    const deleted = await Education.findByIdAndDelete(id);

    if (!deleted) {
      return NextResponse.json({ success: false, message: "Education record not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Education record deleted successfully" });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message || "Error deleting education" }, { status: 500 });
  }
}

