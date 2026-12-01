import { NextRequest, NextResponse } from "next/server";
import { v2 as cloudinary, type UploadApiResponse } from "cloudinary";
import { getSession } from "@/lib/auth";

const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
const apiKey = process.env.CLOUDINARY_API_KEY;
const apiSecret = process.env.CLOUDINARY_API_SECRET;

const isCloudinaryConfigured = Boolean(cloudName && apiKey && apiSecret);

if (isCloudinaryConfigured) {
  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
    secure: true,
  });
}

// POST: Upload an image to Cloudinary
export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    if (!isCloudinaryConfigured) {
      return NextResponse.json(
        {
          success: false,
          configured: false,
          message:
            "Cloudinary credentials (CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET) are missing or incomplete in .env.local. You can paste direct image URLs, or check your Cloudinary configuration.",
        },
        { status: 400 }
      );
    }

    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const subfolder = (formData.get("folder") as string) || "general";

    if (!file) {
      return NextResponse.json({ success: false, message: "No file provided" }, { status: 400 });
    }

    // Validate size (max 4MB to stay safely below Vercel's 4.5MB serverless request body limit)
    const MAX_SIZE = 4 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        { success: false, message: "File exceeds 4MB size limit. Please upload a smaller image." },
        { status: 400 }
      );
    }

    // Validate mime type
    const validMimes = ["image/jpeg", "image/png", "image/webp", "image/svg+xml", "image/gif"];
    if (!validMimes.includes(file.type)) {
      return NextResponse.json(
        { success: false, message: "Invalid image type. Supported formats: JPEG, PNG, WEBP, SVG, GIF." },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const uploadResult = await new Promise<UploadApiResponse>((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            folder: `ratul_portfolio/${subfolder}`,
            resource_type: "auto",
            transformation: [{ quality: "auto", fetch_format: "auto" }],
          },
          (error, result) => {
            if (error || !result) reject(error || new Error("Empty upload result"));
            else resolve(result);
          }
        )
        .end(buffer);
    });

    return NextResponse.json({
      success: true,
      url: uploadResult.secure_url,
      publicId: uploadResult.public_id,
      width: uploadResult.width,
      height: uploadResult.height,
      format: uploadResult.format,
    });
  } catch (error: unknown) {
    console.error("Cloudinary upload error:", error);
    const message = error instanceof Error ? error.message : "Failed to upload image to Cloudinary";
    return NextResponse.json(
      { success: false, message },
      { status: 500 }
    );
  }
}

// DELETE: Remove an image from Cloudinary
export async function DELETE(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    if (!isCloudinaryConfigured) {
      return NextResponse.json(
        { success: false, message: "Cloudinary credentials are not configured" },
        { status: 400 }
      );
    }

    const { publicId } = await req.json();

    if (!publicId) {
      return NextResponse.json({ success: false, message: "publicId is required" }, { status: 400 });
    }

    const result = await cloudinary.uploader.destroy(publicId);

    return NextResponse.json({
      success: true,
      result,
      message: "Image deleted from Cloudinary",
    });
  } catch (error: unknown) {
    console.error("Cloudinary delete error:", error);
    const message = error instanceof Error ? error.message : "Failed to delete image from Cloudinary";
    return NextResponse.json(
      { success: false, message },
      { status: 500 }
    );
  }
}
