import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@lib/auth";
import { uploadToCloudinary, isCloudinaryConfigured } from "@lib/cloudinary";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

// POST /api/admin/upload - Upload file to Cloudinary
export async function POST(req: NextRequest) {
  const auth = requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    if (!isCloudinaryConfigured()) {
      return NextResponse.json(
        {
          error:
            "Cloudinary is not configured. Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET to your environment variables.",
        },
        { status: 500 }
      );
    }

    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file uploaded." }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const result = await uploadToCloudinary(buffer);

    return NextResponse.json({
      message: "File uploaded successfully",
      fileUrl: result.url,
      publicId: result.publicId,
      originalName: file.name,
      size: file.size,
    });
  } catch (err) {
    console.error("Upload error:", err);
    return NextResponse.json(
      { error: "File upload failed. Please try again." },
      { status: 500 }
    );
  }
}
