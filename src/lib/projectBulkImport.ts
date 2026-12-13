import { ProjectCategory } from "@/types";

export const BULK_IMPORT_MAX_PROJECTS = 100;
export const BULK_IMPORT_MAX_FILE_BYTES = 2 * 1024 * 1024; // 2 MB

export const VALID_PROJECT_CATEGORIES: readonly ProjectCategory[] = [
  "Shopify Development",
  "MERN Stack",
  "Next.js Applications",
  "Frontend Development",
  "AI-Powered Applications",
] as const;

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export type BulkImportValidationStatus = "valid" | "invalid" | "duplicate";

export interface NormalizedBulkProjectInput {
  title: string;
  slug: string;
  description: string;
  shortDescription: string;
  category: ProjectCategory;
  technologies: string[];
  coverImage: string;
  coverImagePublicId: string;
  screenshots: string[];
  liveDemoUrl: string;
  githubUrl: string;
  clientRepoUrl: string;
  serverRepoUrl: string;
  isFeatured: boolean;
  displayOrder: number;
  isPublished: boolean;
}

export interface BulkImportRowEvaluation {
  index: number;
  title: string;
  slug: string;
  category: string;
  technologies: string[];
  liveDemoUrl: string;
  isPublished: boolean;
  isFeatured: boolean;
  displayOrder: number;
  status: BulkImportValidationStatus;
  errors: string[];
  duplicateReason?: string;
  normalized?: NormalizedBulkProjectInput;
}

export interface BulkImportEvaluationSummary {
  total: number;
  valid: number;
  invalid: number;
  duplicate: number;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isValidHttpUrl(value: string, allowRelativePath = false): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  if (allowRelativePath && trimmed.startsWith("/")) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function validateOptionalUrlField(
  raw: Record<string, unknown>,
  fieldName: string,
  errors: string[],
  allowRelativePath = false
): string {
  const value = raw[fieldName];
  if (value === undefined || value === null) return "";
  if (typeof value !== "string") {
    errors.push(`${fieldName} must be a string URL.`);
    return "";
  }
  const trimmed = value.trim();
  if (trimmed && !isValidHttpUrl(trimmed, allowRelativePath)) {
    errors.push(`${fieldName} must be a valid http(s) URL.`);
    return trimmed;
  }
  return trimmed;
}

/**
 * Parses and evaluates an uploaded JSON array of project objects for both client preview
 * and authoritative server validation. Checks syntax/type rules and detects intra-file
 * duplicate slugs as well as existing MongoDB slugs when provided.
 */
export function evaluateBulkImportItems(
  items: unknown[],
  existingDbSlugs: Set<string> = new Set()
): {
  rows: BulkImportRowEvaluation[];
  summary: BulkImportEvaluationSummary;
} {
  const seenFileSlugs = new Set<string>();
  const rows: BulkImportRowEvaluation[] = [];

  items.forEach((item, index) => {
    const errors: string[] = [];

    if (!isPlainObject(item)) {
      rows.push({
        index,
        title: `Row #${index + 1}`,
        slug: "",
        category: "",
        technologies: [],
        liveDemoUrl: "",
        isPublished: false,
        isFeatured: false,
        displayOrder: 0,
        status: "invalid",
        errors: ["Each project entry must be a valid JSON object."],
      });
      return;
    }

    // title (required)
    let title = "";
    if (typeof item.title !== "string" || !item.title.trim()) {
      errors.push("title is required and must be a non-empty string.");
    } else {
      title = item.title.trim();
    }

    // slug (required, lowercase URL-safe kebab-case)
    let slug = "";
    if (typeof item.slug !== "string" || !item.slug.trim()) {
      errors.push("slug is required and must be a non-empty string.");
    } else {
      const candidateSlug = item.slug.trim().toLowerCase();
      if (!SLUG_REGEX.test(candidateSlug)) {
        errors.push(
          "slug must contain only lowercase letters, numbers, and single hyphens."
        );
      }
      slug = candidateSlug;
    }

    // description (required)
    let description = "";
    if (typeof item.description !== "string" || !item.description.trim()) {
      errors.push("description is required and must be a non-empty string.");
    } else {
      description = item.description.trim();
    }

    // shortDescription (optional string)
    let shortDescription = "";
    if (item.shortDescription !== undefined && item.shortDescription !== null) {
      if (typeof item.shortDescription !== "string") {
        errors.push("shortDescription must be a string.");
      } else {
        shortDescription = item.shortDescription.trim();
      }
    }

    // category (required enum)
    let category: ProjectCategory = "Shopify Development";
    let categoryDisplay = "";
    if (typeof item.category !== "string" || !item.category.trim()) {
      errors.push(
        `category is required (${VALID_PROJECT_CATEGORIES.join(", ")}).`
      );
    } else {
      categoryDisplay = item.category.trim();
      if (
        !VALID_PROJECT_CATEGORIES.includes(categoryDisplay as ProjectCategory)
      ) {
        errors.push(
          `Invalid category "${categoryDisplay}". Must be one of: ${VALID_PROJECT_CATEGORIES.join(", ")}.`
        );
      } else {
        category = categoryDisplay as ProjectCategory;
      }
    }

    // technologies (array of non-empty strings)
    let technologies: string[] = [];
    if (item.technologies === undefined) {
      errors.push("technologies is required and must be an array of strings.");
    } else if (
      !Array.isArray(item.technologies) ||
      item.technologies.some((t) => typeof t !== "string" || !t.trim())
    ) {
      errors.push("technologies must be an array of non-empty strings.");
    } else {
      technologies = Array.from(
        new Set(item.technologies.map((t) => (t as string).trim()))
      );
    }

    // URL fields
    const liveDemoUrl = validateOptionalUrlField(item, "liveDemoUrl", errors);
    const githubUrl = validateOptionalUrlField(item, "githubUrl", errors);
    const clientRepoUrl = validateOptionalUrlField(
      item,
      "clientRepoUrl",
      errors
    );
    const serverRepoUrl = validateOptionalUrlField(
      item,
      "serverRepoUrl",
      errors
    );
    const coverImage = validateOptionalUrlField(
      item,
      "coverImage",
      errors,
      true
    );

    let coverImagePublicId = "";
    if (
      item.coverImagePublicId !== undefined &&
      item.coverImagePublicId !== null
    ) {
      if (typeof item.coverImagePublicId !== "string") {
        errors.push("coverImagePublicId must be a string.");
      } else {
        coverImagePublicId = item.coverImagePublicId.trim();
      }
    }

    let screenshots: string[] = [];
    if (item.screenshots !== undefined && item.screenshots !== null) {
      if (
        !Array.isArray(item.screenshots) ||
        item.screenshots.some(
          (s) => typeof s !== "string" || !isValidHttpUrl(s, true)
        )
      ) {
        errors.push("screenshots must be an array of valid image URLs.");
      } else {
        screenshots = (item.screenshots as string[])
          .map((s) => s.trim())
          .filter(Boolean);
      }
    }

    // Booleans: default to false unless explicitly supplied and valid
    let isFeatured = false;
    if (item.isFeatured !== undefined) {
      if (typeof item.isFeatured !== "boolean") {
        errors.push("isFeatured must be a boolean.");
      } else {
        isFeatured = item.isFeatured;
      }
    }

    let isPublished = false;
    if (item.isPublished !== undefined) {
      if (typeof item.isPublished !== "boolean") {
        errors.push("isPublished must be a boolean.");
      } else {
        isPublished = item.isPublished;
      }
    }

    // displayOrder: finite number, default 0
    let displayOrder = 0;
    if (item.displayOrder !== undefined) {
      if (
        typeof item.displayOrder !== "number" ||
        !Number.isFinite(item.displayOrder)
      ) {
        errors.push("displayOrder must be a valid number.");
      } else {
        displayOrder = item.displayOrder;
      }
    }

    // Duplicate detection (intra-file or existing DB)
    let status: BulkImportValidationStatus = errors.length > 0 ? "invalid" : "valid";
    let duplicateReason: string | undefined;

    if (slug) {
      const normalizedDbSlugs = existingDbSlugs;
      if (normalizedDbSlugs.has(slug)) {
        status = "duplicate";
        duplicateReason = `Slug "${slug}" already exists in MongoDB.`;
        if (errors.length === 0) {
          errors.push(duplicateReason);
        }
      } else if (seenFileSlugs.has(slug)) {
        status = "duplicate";
        duplicateReason = `Duplicate slug "${slug}" appears more than once in this file.`;
        if (errors.length === 0) {
          errors.push(duplicateReason);
        }
      }
      if (SLUG_REGEX.test(slug)) {
        seenFileSlugs.add(slug);
      }
    }

    const row: BulkImportRowEvaluation = {
      index,
      title: title || `Row #${index + 1}`,
      slug,
      category: categoryDisplay,
      technologies,
      liveDemoUrl,
      isPublished,
      isFeatured,
      displayOrder,
      status,
      errors,
      duplicateReason,
    };

    if (status === "valid") {
      row.normalized = {
        title,
        slug,
        description,
        shortDescription,
        category,
        technologies,
        coverImage,
        coverImagePublicId,
        screenshots,
        liveDemoUrl,
        githubUrl,
        clientRepoUrl,
        serverRepoUrl,
        isFeatured,
        displayOrder,
        isPublished,
      };
    }

    rows.push(row);
  });

  const summary: BulkImportEvaluationSummary = {
    total: rows.length,
    valid: rows.filter((r) => r.status === "valid").length,
    invalid: rows.filter((r) => r.status === "invalid").length,
    duplicate: rows.filter((r) => r.status === "duplicate").length,
  };

  return { rows, summary };
}

/**
 * Safely parses uploaded JSON text and verifies the root array structure.
 */
export function parseBulkProjectJson(jsonText: string): {
  items?: unknown[];
  error?: string;
} {
  let parsed: unknown;
  try {
    parsed = JSON.parse(jsonText);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Invalid JSON syntax";
    return { error: `Malformed JSON: ${message}` };
  }

  if (!Array.isArray(parsed)) {
    return { error: "Root JSON value must be an array of project objects." };
  }

  if (parsed.length === 0) {
    return { error: "Uploaded JSON array is empty. Add at least one project." };
  }

  if (parsed.length > BULK_IMPORT_MAX_PROJECTS) {
    return {
      error: `Too many projects in one upload (${parsed.length}). Maximum allowed per import is ${BULK_IMPORT_MAX_PROJECTS}.`,
    };
  }

  return { items: parsed };
}
