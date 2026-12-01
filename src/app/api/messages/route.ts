import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import connectToDatabase from "@/lib/mongodb";
import ContactMessage from "@/models/ContactMessage";
import { getSession } from "@/lib/auth";
import { isValidObjectId } from "@/lib/apiUtils";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please provide a valid email address"),
  subject: z.string().optional().default("Portfolio Contact"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

// Simple in-memory rate limiting map (IP -> timestamps)
const rateLimitMap = new Map<string, number[]>();

export async function GET(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    const db = await connectToDatabase();
    if (!db) {
      return NextResponse.json({ success: true, messages: [], offline: true });
    }

    const { searchParams } = new URL(req.url);
    const filter = searchParams.get("filter"); // 'unread', 'read', 'all'
    const search = searchParams.get("search");

    const query: Record<string, unknown> = {};
    if (filter === "unread") {
      query.isRead = false;
    } else if (filter === "read") {
      query.isRead = true;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { subject: { $regex: search, $options: "i" } },
        { message: { $regex: search, $options: "i" } },
      ];
    }

    const messages = await ContactMessage.find(query).sort({ createdAt: -1 }).lean();
    return NextResponse.json({ success: true, messages });
  } catch {
    return NextResponse.json({ success: false, message: "Failed to fetch messages" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "unknown";
    const now = Date.now();
    const timestamps = rateLimitMap.get(ip) || [];
    const windowStart = now - 60000; // 1 minute window
    const recent = timestamps.filter((t) => t > windowStart);

    // Limit to 4 messages per minute per IP to prevent spam
    if (recent.length >= 4) {
      return NextResponse.json(
        { success: false, message: "Too many messages sent. Please wait a minute and try again." },
        { status: 429 }
      );
    }
    recent.push(now);
    rateLimitMap.set(ip, recent);

    const body = await req.json();
    const validation = contactSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { success: false, message: validation.error.issues[0]?.message || "Validation error" },
        { status: 400 }
      );
    }

    const db = await connectToDatabase();
    if (!db) {
      return NextResponse.json(
        { success: false, message: "Database is temporarily unavailable. Please try again shortly." },
        { status: 503 }
      );
    }

    const created = await ContactMessage.create({
      ...validation.data,
      isRead: false,
    });

    return NextResponse.json({
      success: true,
      message: "Thank you for your message! MD. Shahriar Ratul will get back to you shortly.",
      messageId: created._id,
    });
  } catch (error: any) {
    console.error("Contact message error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to send message. Please try again or reach out directly via email." },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { id, isRead } = body;

    if (!id || !isValidObjectId(id)) {
      return NextResponse.json({ success: false, message: "Valid Message ID is required" }, { status: 400 });
    }

    const db = await connectToDatabase();
    if (!db) {
      return NextResponse.json({ success: false, message: "Database unavailable" }, { status: 503 });
    }

    const updated = await ContactMessage.findByIdAndUpdate(
      id,
      { isRead: Boolean(isRead) },
      { new: true }
    );

    if (!updated) {
      return NextResponse.json({ success: false, message: "Message not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: updated });
  } catch {
    return NextResponse.json({ success: false, message: "Error updating message status" }, { status: 500 });
  }
}
