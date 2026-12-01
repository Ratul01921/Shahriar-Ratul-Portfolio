import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import Project from "@/models/Project";
import Skill from "@/models/Skill";
import Experience from "@/models/Experience";
import Education from "@/models/Education";
import Service from "@/models/Service";
import Testimonial from "@/models/Testimonial";
import ContactMessage from "@/models/ContactMessage";
import AIJourney from "@/models/AIJourney";
import { getSession } from "@/lib/auth";
import {
  DEFAULT_AI_JOURNEY,
  DEFAULT_EDUCATIONS,
  DEFAULT_EXPERIENCES,
  DEFAULT_PROJECTS,
  DEFAULT_SERVICES,
  DEFAULT_SKILLS,
} from "@/lib/defaultData";

export async function GET() {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    const db = await connectToDatabase();
    if (!db) {
      return NextResponse.json({
        success: true,
        offline: true,
        stats: {
          projectsCount: DEFAULT_PROJECTS.length,
          skillsCount: DEFAULT_SKILLS.length,
          experienceCount: DEFAULT_EXPERIENCES.length,
          educationCount: DEFAULT_EDUCATIONS.length,
          servicesCount: DEFAULT_SERVICES.length,
          testimonialsCount: 0,
          aiJourneyCount: DEFAULT_AI_JOURNEY.length,
          unreadMessagesCount: 0,
          totalMessagesCount: 0,
        },
        recentMessages: [],
        recentProjects: [],
        categoryDistribution: [],
      });
    }

    const [
      projectsCount,
      skillsCount,
      experienceCount,
      educationCount,
      servicesCount,
      testimonialsCount,
      aiJourneyCount,
      unreadMessagesCount,
      totalMessagesCount,
      recentMessages,
      recentProjects,
      categoryDistribution,
    ] = await Promise.all([
      Project.countDocuments(),
      Skill.countDocuments(),
      Experience.countDocuments(),
      Education.countDocuments(),
      Service.countDocuments(),
      Testimonial.countDocuments(),
      AIJourney.countDocuments(),
      ContactMessage.countDocuments({ isRead: false }),
      ContactMessage.countDocuments(),
      ContactMessage.find().sort({ createdAt: -1 }).limit(5).lean(),
      Project.find().sort({ displayOrder: 1, createdAt: -1 }).limit(4).lean(),
      Project.aggregate([{ $group: { _id: "$category", count: { $sum: 1 } } }]),
    ]);

    return NextResponse.json({
      success: true,
      stats: {
        projectsCount,
        skillsCount,
        experienceCount,
        educationCount,
        servicesCount,
        testimonialsCount,
        aiJourneyCount,
        unreadMessagesCount,
        totalMessagesCount,
      },
      recentMessages,
      recentProjects,
      categoryDistribution,
    });
  } catch (error: any) {
    console.error("Stats API error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to load dashboard statistics" },
      { status: 500 }
    );
  }
}
