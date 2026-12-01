import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import connectToDatabase from "@/lib/mongodb";
import Testimonial from "@/models/Testimonial";
import { getSession } from "@/lib/auth";
import { revalidatePortfolio } from "@/lib/apiUtils";

const testimonialSchema = z.object({
  clientName: z.string().min(1, "Client name is required"),
  designation: z.string().optional().default(""),
  company: z.string().optional().default(""),
  quote: z.string().min(1, "Quote is required"),
  clientPhoto: z.string().optional().default(""),
  clientPhotoPublicId: z.string().optional().default(""),
  rating: z.number().min(1).max(5).default(5),
  displayOrder: z.number().default(0),
  isPublished: z.boolean().default(true),
});

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const wantsAdmin = searchParams.get("admin") === "true";

    const db = await connectToDatabase();
    if (!db) {
      return NextResponse.json({ success: true, testimonials: [], offline: true });
    }

    let isAdmin = false;
    if (wantsAdmin) {
      const session = await getSession();
      if (!session) {
        return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
      }
      isAdmin = true;
    }

    const query: Record<string, unknown> = {};
    if (!isAdmin) {
      query.isPublished = true;
    }

    const testimonials = await Testimonial.find(query).sort({ displayOrder: 1, createdAt: -1 }).lean();
    return NextResponse.json({ success: true, testimonials });
  } catch {
    return NextResponse.json({ success: false, message: "Failed to fetch testimonials" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const validation = testimonialSchema.safeParse(body);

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

    const testimonial = await Testimonial.create(validation.data);
    revalidatePortfolio();

    return NextResponse.json({ success: true, testimonial }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to create testimonial" },
      { status: 500 }
    );
  }
}
