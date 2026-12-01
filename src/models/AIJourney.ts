import mongoose, { Schema, Model } from "mongoose";
import { IAIJourney } from "@/types";

const AIJourneySchema = new Schema<IAIJourney>(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
    },
    category: {
      type: String,
      enum: [
        "AI Applications",
        "AI Agent Workflows",
        "API Integrations",
        "Intelligent Automation",
        "Experiments & Research",
      ],
      required: true,
      default: "AI Applications",
    },
    technologies: {
      type: [String],
      default: [],
    },
    imageUrl: {
      type: String,
      default: "",
    },
    imagePublicId: {
      type: String,
      default: "",
    },
    externalLink: {
      type: String,
      default: "",
      trim: true,
    },
    date: {
      type: String,
      required: true,
    },
    isPublished: {
      type: Boolean,
      default: true,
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

AIJourneySchema.index({ isPublished: 1, displayOrder: 1, createdAt: -1 });

const AIJourney: Model<IAIJourney> =
  mongoose.models.AIJourney ||
  mongoose.model<IAIJourney>("AIJourney", AIJourneySchema);

export default AIJourney;

