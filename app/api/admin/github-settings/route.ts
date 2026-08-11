import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@lib/prisma";
import { requireAdmin } from "@lib/auth";

export const dynamic = "force-dynamic";

// GET /api/admin/github-settings
export async function GET(req: NextRequest) {
  const auth = requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    let github = await prisma.githubSettings.findFirst();
    if (!github) {
      github = await prisma.githubSettings.create({
        data: {
          username: "chaklu",
          repoCount: 6,
          sectionTitle: "GitHub Activity",
          isActive: true,
        },
      });
    }
    return NextResponse.json({ github });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to fetch GitHub settings" },
      { status: 500 }
    );
  }
}

// PUT /api/admin/github-settings
export async function PUT(req: NextRequest) {
  const auth = requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const existing = await prisma.githubSettings.findFirst();
    const data = await req.json();

    let updated;
    if (existing) {
      updated = await prisma.githubSettings.update({
        where: { id: existing.id },
        data: {
          username: data.username ?? existing.username,
          repoCount: Number(data.repoCount) || existing.repoCount,
          sectionTitle: data.sectionTitle ?? existing.sectionTitle,
          isActive: data.isActive ?? existing.isActive,
        },
      });
    } else {
      updated = await prisma.githubSettings.create({
        data: {
          username: data.username || "chaklu",
          repoCount: Number(data.repoCount) || 6,
          sectionTitle: data.sectionTitle || "GitHub Activity",
          isActive: data.isActive ?? true,
        },
      });
    }

    return NextResponse.json({
      message: "GitHub settings updated successfully",
      github: updated,
    });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to update GitHub settings" },
      { status: 500 }
    );
  }
}
