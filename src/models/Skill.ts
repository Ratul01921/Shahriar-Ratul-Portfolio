import mongoose, { Schema, Model } from "mongoose";
import { ISkill } from "@/types";

const SkillSchema = new Schema<ISkill>(
  {
    name: {
      type: String,
      required: [true, "Skill name is required"],
      trim: true,
    },
    category: {
      type: String,
      enum: [
        "Frontend Development",
        "Backend Development",
        "Database",
        "Shopify Development",
        "Tools & Technologies",
        "AI & Automation",
      ],
      required: true,
    },
    icon: {
      type: String,
      default: "",
    },
    proficiencyLevel: {
      type: String,
      default: "",
    },
    displayOrder: {
      type: Number,
      default: 0,
    },
    isEnabled: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

SkillSchema.index({ isEnabled: 1, displayOrder: 1, createdAt: 1 });
SkillSchema.index({ category: 1, displayOrder: 1 });

const Skill: Model<ISkill> =
  mongoose.models.Skill || mongoose.model<ISkill>("Skill", SkillSchema);

export default Skill;

