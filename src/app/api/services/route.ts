import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import connectToDatabase from "@/lib/mongodb";
import Service from "@/models/Service";
import { getSession } from "@/lib/auth";
import { revalidatePortfolio } from "@/lib/apiUtils";

const serviceSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  icon: z.string().optional().default("Layout"),
  features: z.array(z.string()).default([]),
  displayOrder: z.number().default(0),
  isPublished: z.boolean().default(true),
});

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const wantsAdmin = searchParams.get("admin") === "true";

    const db = await connectToDatabase();
    if (!db) {
      return NextResponse.json({ success: true, services: [], offline: true });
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

    const services = await Service.find(query).sort({ displayOrder: 1, createdAt: 1 }).lean();
    return NextResponse.json({ success: true, services });
  } catch {
    return NextResponse.json({ success: false, message: "Failed to fetch services" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const validation = serviceSchema.safeParse(body);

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

    const service = await Service.create(validation.data);
    revalidatePortfolio();

    return NextResponse.json({ success: true, service }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to create service" },
      { status: 500 }
    );
  }
}
