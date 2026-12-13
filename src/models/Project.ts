import mongoose, { Schema, Model } from "mongoose";
import { IProject } from "@/types";

const ProjectSchema = new Schema<IProject>(
  {
    title: {
      type: String,
      required: [true, "Project title is required"],
      trim: true,
    },
    slug: {
      type: String,
      required: [true, "Project slug is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Project description is required"],
    },
    shortDescription: {
      type: String,
      trim: true,
    },
    category: {
      type: String,
      enum: [
        "Shopify Development",
        "MERN Stack",
        "Next.js Applications",
        "Frontend Development",
        "AI-Powered Applications",
      ],
      required: true,
      default: "Shopify Development",
    },
    technologies: {
      type: [String],
      default: [],
    },
    coverImage: {
      type: String,
      default: "",
    },
    coverImagePublicId: {
      type: String,
      default: "",
    },
    screenshots: {
      type: [String],
      default: [],
    },
    liveDemoUrl: {
      type: String,
      trim: true,
      default: "",
    },
    githubUrl: {
      type: String,
      trim: true,
      default: "",
    },
    clientRepoUrl: {
      type: String,
      trim: true,
      default: "",
    },
    serverRepoUrl: {
      type: String,
      trim: true,
      default: "",
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    displayOrder: {
      type: Number,
      default: 0,
    },
    isPublished: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

ProjectSchema.index({ isPublished: 1, displayOrder: 1, createdAt: -1 });
ProjectSchema.index({ category: 1, isPublished: 1 });

const Project: Model<IProject> =
  mongoose.models.Project || mongoose.model<IProject>("Project", ProjectSchema);

export default Project;

