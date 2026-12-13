import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import Project from "@/models/Project";
import { getSession } from "@/lib/auth";
import { revalidatePortfolio } from "@/lib/apiUtils";
import {
  BULK_IMPORT_MAX_PROJECTS,
  evaluateBulkImportItems,
  NormalizedBulkProjectInput,
} from "@/lib/projectBulkImport";

interface ImportResultRecord {
  index: number;
  title: string;
  slug: string;
  reason?: string;
  errors?: string[];
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { success: false, message: "Malformed JSON request body." },
        { status: 400 }
      );
    }

    const rawItems = Array.isArray(body)
      ? body
      : body && typeof body === "object" && "projects" in body
        ? (body as { projects: unknown }).projects
        : undefined;

    if (!Array.isArray(rawItems)) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Request body must contain a JSON array of project objects.",
        },
        { status: 400 }
      );
    }

    if (rawItems.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Uploaded JSON array is empty. Provide at least one project.",
        },
        { status: 400 }
      );
    }

    if (rawItems.length > BULK_IMPORT_MAX_PROJECTS) {
      return NextResponse.json(
        {
          success: false,
          message: `Cannot import more than ${BULK_IMPORT_MAX_PROJECTS} projects in a single request.`,
        },
        { status: 400 }
      );
    }

    const db = await connectToDatabase();
    if (!db) {
      return NextResponse.json(
        { success: false, message: "Database is currently unavailable" },
        { status: 503 }
      );
    }

    const candidateSlugs = Array.from(
      new Set(
        rawItems
          .map((item) =>
            item &&
            typeof item === "object" &&
            !Array.isArray(item) &&
            typeof (item as Record<string, unknown>).slug === "string"
              ? ((item as Record<string, unknown>).slug as string)
                  .trim()
                  .toLowerCase()
              : ""
          )
          .filter(Boolean)
      )
    );

    const existingDocs =
      candidateSlugs.length > 0
        ? await Project.find({ slug: { $in: candidateSlugs } })
            .select("slug")
            .lean()
        : [];

    const existingSlugSet = new Set(
      existingDocs
        .map((doc) => doc.slug?.toLowerCase().trim())
        .filter((s): s is string => Boolean(s))
    );

    const { rows } = evaluateBulkImportItems(rawItems, existingSlugSet);

    const validRows = rows.filter(
      (r): r is typeof r & { normalized: NormalizedBulkProjectInput } =>
        r.status === "valid" && Boolean(r.normalized)
    );

    const duplicates: ImportResultRecord[] = rows
      .filter((r) => r.status === "duplicate")
      .map((r) => ({
        index: r.index,
        title: r.title,
        slug: r.slug,
        reason:
          r.duplicateReason || `Duplicate slug "${r.slug}" was skipped.`,
      }));

    const failed: ImportResultRecord[] = rows
      .filter((r) => r.status === "invalid")
      .map((r) => ({
        index: r.index,
        title: r.title,
        slug: r.slug,
        errors: r.errors,
      }));

    const importedProjects: ImportResultRecord[] = [];

    if (validRows.length > 0) {
      const docsToInsert = validRows.map((r) => r.normalized);

      try {
        const inserted = await Project.insertMany(docsToInsert, {
          ordered: false,
        });

        const insertedSlugSet = new Set(
          inserted.map((doc) => doc.slug.toLowerCase())
        );

        for (const row of validRows) {
          if (insertedSlugSet.has(row.slug)) {
            importedProjects.push({
              index: row.index,
              title: row.title,
              slug: row.slug,
            });
          }
        }
      } catch (bulkError: unknown) {
        const errObj = bulkError as {
          insertedDocs?: Array<{ slug?: string }>;
          writeErrors?: Array<{
            index?: number;
            code?: number;
            errmsg?: string;
            err?: { code?: number; errmsg?: string };
          }>;
          message?: string;
        };

        const insertedSlugs = new Set(
          (errObj.insertedDocs || [])
            .map((d) => d.slug?.toLowerCase())
            .filter((s): s is string => Boolean(s))
        );

        const writeErrors = errObj.writeErrors || [];
        const failedWriteIndices = new Set<number>();

        for (const we of writeErrors) {
          const insertIdx = typeof we.index === "number" ? we.index : -1;
          const matchedRow = insertIdx >= 0 ? validRows[insertIdx] : undefined;
          const code = we.code ?? we.err?.code;
          const errmsg = we.errmsg ?? we.err?.errmsg ?? "Database write failed.";

          if (matchedRow) {
            failedWriteIndices.add(insertIdx);
            if (code === 11000) {
              duplicates.push({
                index: matchedRow.index,
                title: matchedRow.title,
                slug: matchedRow.slug,
                reason: `Slug "${matchedRow.slug}" already exists in MongoDB.`,
              });
            } else {
              failed.push({
                index: matchedRow.index,
                title: matchedRow.title,
                slug: matchedRow.slug,
                errors: [errmsg],
              });
            }
          }
        }

        validRows.forEach((row, idx) => {
          if (insertedSlugs.has(row.slug)) {
            importedProjects.push({
              index: row.index,
              title: row.title,
              slug: row.slug,
            });
          } else if (!failedWriteIndices.has(idx) && writeErrors.length === 0) {
            failed.push({
              index: row.index,
              title: row.title,
              slug: row.slug,
              errors: [errObj.message || "Failed to insert project record."],
            });
          }
        });
      }
    }

    if (importedProjects.length > 0) {
      revalidatePortfolio();
    }

    const summary = {
      total: rawItems.length,
      imported: importedProjects.length,
      skipped: duplicates.length,
      duplicate: duplicates.length,
      failed: failed.length,
    };

    const message =
      importedProjects.length > 0
        ? `Imported ${importedProjects.length} project${importedProjects.length === 1 ? "" : "s"}${
            duplicates.length > 0 ? `, skipped ${duplicates.length} duplicate(s)` : ""
          }${failed.length > 0 ? `, ${failed.length} failed` : ""}.`
        : duplicates.length > 0 && failed.length === 0
          ? `No new projects imported. Skipped ${duplicates.length} duplicate project(s).`
          : `Import completed with 0 imported project(s) (${duplicates.length} duplicate, ${failed.length} failed).`;

    return NextResponse.json(
      {
        success: true,
        message,
        summary,
        importedProjects,
        duplicates,
        failed,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("POST /api/projects/bulk-import error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to process bulk project import",
      },
      { status: 500 }
    );
  }
}
