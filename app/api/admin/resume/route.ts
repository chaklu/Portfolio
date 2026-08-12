import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@lib/prisma";
import { requireAdmin } from "@lib/auth";
import { purgePortfolioCache } from "@lib/revalidate";

export const dynamic = "force-dynamic";

// GET /api/admin/resume
export async function GET(req: NextRequest) {
  const auth = requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const resumes = await prisma.resume.findMany({
      orderBy: { updatedAt: "desc" },
    });
    return NextResponse.json({ resumes });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to fetch resumes" },
      { status: 500 }
    );
  }
}

// POST /api/admin/resume
export async function POST(req: NextRequest) {
  const auth = requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const { title, fileUrl, isActive } = await req.json();

    if (!fileUrl) {
      return NextResponse.json(
        { error: "Resume file URL is required." },
        { status: 400 }
      );
    }

    if (isActive) {
      await prisma.resume.updateMany({ data: { isActive: false } });
    }

    const resume = await prisma.resume.create({
      data: {
        title: title || "Resume",
        fileUrl,
        isActive: isActive ?? true,
      },
    });

    purgePortfolioCache();

    return NextResponse.json(
      { message: "Resume uploaded successfully", resume },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to upload resume entry" },
      { status: 500 }
    );
  }
}
