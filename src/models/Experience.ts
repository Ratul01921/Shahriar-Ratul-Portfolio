import mongoose, { Schema, Model } from "mongoose";
import { IExperience } from "@/types";

const ExperienceSchema = new Schema<IExperience>(
  {
    title: {
      type: String,
      required: [true, "Job title is required"],
      trim: true,
    },
    company: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
    },
    employmentType: {
      type: String,
      default: "Full-time",
    },
    location: {
      type: String,
      default: "Dhaka, Bangladesh",
    },
    startDate: {
      type: String,
      required: [true, "Start date is required"],
    },
    endDate: {
      type: String,
      default: "",
    },
    isCurrentRole: {
      type: Boolean,
      default: false,
    },
    responsibilities: {
      type: [String],
      default: [],
    },
    technologies: {
      type: [String],
      default: [],
    },
    displayOrder: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

ExperienceSchema.index({ displayOrder: 1, createdAt: -1 });

const Experience: Model<IExperience> =
  mongoose.models.Experience ||
  mongoose.model<IExperience>("Experience", ExperienceSchema);

export default Experience;

