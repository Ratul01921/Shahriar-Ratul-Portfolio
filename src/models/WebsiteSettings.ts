import mongoose, { Schema, Model } from "mongoose";
import { IWebsiteSettings } from "@/types";

const WebsiteSettingsSchema = new Schema<IWebsiteSettings>(
  {
    siteTitle: {
      type: String,
      default: "MD. Shahriar Ratul — Shopify & MERN Stack Developer",
    },
    siteDescription: {
      type: String,
      default:
        "Personal portfolio of MD. Shahriar Ratul, specializing in modern Shopify storefronts, full-stack MERN applications, and intelligent AI workflows.",
    },
    headline: {
      type: String,
      default: "Building for the web. Evolving with AI.",
    },
    subheadline: {
      type: String,
      default:
        "I build high-performing Shopify storefronts and modern full-stack web applications, while continuously exploring AI-powered applications and intelligent automation.",
    },
    shortBio: {
      type: String,
      default:
        "Shopify & MERN Stack Developer with 2+ years of experience and 250+ websites built, creating conversion-driven storefronts and scalable web applications.",
    },
    fullBio: {
      type: String,
      default:
        "I am a Shopify & MERN Stack Developer with over 2 years of professional experience and 250+ websites built. I specialize in custom Shopify Liquid themes, high-converting e-commerce storefronts, and full-stack web applications using React.js, Next.js, Node.js, Express, and MongoDB. Several e-commerce stores I developed are actively operating in the market and generating 1,000+ sales. I am also continuously learning and adapting to AI-powered applications, AI agents, and intelligent automation.",
    },
    profileImage: {
      type: String,
      default: "",
    },
    profileImagePublicId: {
      type: String,
      default: "",
    },
    location: {
      type: String,
      default: "Dhaka, Bangladesh",
    },
    email: {
      type: String,
      default: "shahriarratul84@gmail.com",
    },
    phone: {
      type: String,
      default: "",
    },
    githubUrl: {
      type: String,
      default: "https://github.com/Ratul01921",
    },
    linkedinUrl: {
      type: String,
      default: "https://bd.linkedin.com/in/shahriarratul",
    },
    resumeUrl: {
      type: String,
      default: "/MD_Shahriar_Ratul_CV.pdf",
    },
    isAvailableForHire: {
      type: Boolean,
      default: true,
    },
    availabilityStatusText: {
      type: String,
      default: "Available for new projects & opportunities",
    },
    seoTitle: {
      type: String,
      default: "MD. Shahriar Ratul | Portfolio",
    },
    seoDescription: {
      type: String,
      default:
        "MD. Shahriar Ratul's Portfolio — Professional Shopify & MERN Stack Developer based in Dhaka, Bangladesh.",
    },
    keywords: {
      type: [String],
      default: [
        "Shopify Developer",
        "MERN Stack Developer",
        "React",
        "Next.js",
        "Liquid",
        "Frontend Developer",
        "Full-Stack Developer",
        "AI Developer",
      ],
    },
    sectionVisibility: {
      about: { type: Boolean, default: true },
      skills: { type: Boolean, default: true },
      experience: { type: Boolean, default: true },
      education: { type: Boolean, default: true },
      projects: { type: Boolean, default: true },
      services: { type: Boolean, default: true },
      aiJourney: { type: Boolean, default: true },
      testimonials: { type: Boolean, default: true },
      contact: { type: Boolean, default: true },
    },
  },
  {
    timestamps: true,
  }
);

const WebsiteSettings: Model<IWebsiteSettings> =
  mongoose.models.WebsiteSettings ||
  mongoose.model<IWebsiteSettings>("WebsiteSettings", WebsiteSettingsSchema);

export default WebsiteSettings;

