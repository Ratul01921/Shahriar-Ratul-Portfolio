import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import WebsiteSettings from "@/models/WebsiteSettings";
import { getSession } from "@/lib/auth";

export async function GET() {
  try {
    await connectToDatabase();
    let settings = await WebsiteSettings.findOne().lean();

    if (!settings) {
      // Create default settings if not exists
      settings = await WebsiteSettings.create({
        siteTitle: "MD. Shahriar Ratul — Shopify & MERN Stack Developer",
        siteDescription:
          "Personal portfolio of MD. Shahriar Ratul, specializing in modern Shopify storefronts, full-stack MERN applications, and intelligent AI workflows.",
        headline: "Building for the web. Evolving with AI.",
        subheadline:
          "I build high-performing Shopify storefronts and modern full-stack web applications, while continuously exploring AI-powered applications and intelligent automation.",
        shortBio:
          "Developer with professional experience in Shopify theme development, Liquid, storefront customization, product data migration, React.js, Next.js, Node.js, Express.js, and MongoDB.",
        fullBio:
          "I am a developer focused on building modern, responsive, user-friendly web applications and high-converting Shopify storefronts. I have professional experience working with Shopify theme development, Shopify Liquid, storefront customization, product data migration, React.js, Next.js, Node.js, Express.js, and MongoDB. I am also continuously learning and adapting to the changing software development landscape, especially AI-powered applications, AI agents, intelligent automation, and modern development workflows.",
        location: "Dhaka, Bangladesh",
        email: "shahriarratul84@gmail.com",
        githubUrl: "https://github.com/Ratul01921",
        linkedinUrl: "https://bd.linkedin.com/in/shahriarratul",
        isAvailableForHire: true,
        availabilityStatusText: "Available for new projects & opportunities",
        sectionVisibility: {
          about: true,
          skills: true,
          experience: true,
          education: true,
          projects: true,
          services: true,
          aiJourney: true,
          testimonials: true,
          contact: true,
        },
      });
    }

    return NextResponse.json({ success: true, settings });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: "Failed to fetch website settings" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    await connectToDatabase();

    const updated = await WebsiteSettings.findOneAndUpdate({}, body, {
      new: true,
      upsert: true,
      runValidators: true,
    });

    return NextResponse.json({ success: true, settings: updated });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to update website settings" },
      { status: 500 }
    );
  }
}

