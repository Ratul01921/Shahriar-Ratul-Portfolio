import mongoose, { Schema, Model } from "mongoose";
import { IEducation } from "@/types";

const EducationSchema = new Schema<IEducation>(
  {
    degree: {
      type: String,
      required: [true, "Degree name is required"],
      trim: true,
    },
    institution: {
      type: String,
      required: [true, "Institution name is required"],
      trim: true,
    },
    location: {
      type: String,
      default: "Bangladesh",
    },
    startYear: {
      type: String,
      required: [true, "Start year is required"],
    },
    endYear: {
      type: String,
      default: "",
    },
    isCurrentlyStudying: {
      type: Boolean,
      default: false,
    },
    result: {
      type: String,
      default: "",
    },
    description: {
      type: String,
      default: "",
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

EducationSchema.index({ displayOrder: 1, createdAt: -1 });

const Education: Model<IEducation> =
  mongoose.models.Education ||
  mongoose.model<IEducation>("Education", EducationSchema);

export default Education;

