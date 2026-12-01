import mongoose from "mongoose";
import { revalidatePath, revalidateTag } from "next/cache";

export function isValidObjectId(id: string): boolean {
  return mongoose.Types.ObjectId.isValid(id);
}

export function stripImmutableFields<T extends Record<string, unknown>>(
  data: T
): Omit<T, "_id" | "__v" | "createdAt" | "updatedAt"> {
  const cleaned = { ...data };
  delete cleaned._id;
  delete cleaned.__v;
  delete cleaned.createdAt;
  delete cleaned.updatedAt;
  return cleaned as Omit<T, "_id" | "__v" | "createdAt" | "updatedAt">;
}

export function revalidatePortfolio(): void {
  try {
    revalidateTag("portfolio-data", { expire: 0 });
    revalidatePath("/");
    revalidatePath("/sitemap.xml");
  } catch {
    // No-op outside Next.js request context
  }
}
