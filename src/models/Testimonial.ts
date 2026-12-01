import mongoose, { Schema, Model } from "mongoose";
import { ITestimonial } from "@/types";

const TestimonialSchema = new Schema<ITestimonial>(
  {
    clientName: {
      type: String,
      required: [true, "Client name is required"],
      trim: true,
    },
    designation: {
      type: String,
      default: "",
    },
    company: {
      type: String,
      default: "",
    },
    quote: {
      type: String,
      required: [true, "Testimonial quote is required"],
    },
    clientPhoto: {
      type: String,
      default: "",
    },
    clientPhotoPublicId: {
      type: String,
      default: "",
    },
    rating: {
      type: Number,
      default: 5,
      min: 1,
      max: 5,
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

TestimonialSchema.index({ isPublished: 1, displayOrder: 1, createdAt: -1 });

const Testimonial: Model<ITestimonial> =
  mongoose.models.Testimonial ||
  mongoose.model<ITestimonial>("Testimonial", TestimonialSchema);

export default Testimonial;

