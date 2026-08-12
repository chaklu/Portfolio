import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@lib/prisma";
import { requireAdmin } from "@lib/auth";
import { purgePortfolioCache } from "@lib/revalidate";

export const dynamic = "force-dynamic";

// GET /api/admin/social-links
export async function GET(req: NextRequest) {
  const auth = requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const socialLinks = await prisma.socialLink.findMany({
      orderBy: [{ displayOrder: "asc" }],
    });
    return NextResponse.json({ socialLinks });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to fetch social links" },
      { status: 500 }
    );
  }
}

// POST /api/admin/social-links
export async function POST(req: NextRequest) {
  const auth = requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const { platform, url, icon, displayOrder, isActive } = await req.json();

    if (!platform || !url) {
      return NextResponse.json(
        { error: "Platform name and URL are required." },
        { status: 400 }
      );
    }

    const socialLink = await prisma.socialLink.create({
      data: {
        platform,
        url,
        icon: icon || null,
        displayOrder: Number(displayOrder) || 0,
        isActive: isActive ?? true,
      },
    });

    purgePortfolioCache();

    return NextResponse.json(
      { message: "Social link added successfully", socialLink },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to add social link" },
      { status: 500 }
    );
  }
}
