import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@lib/prisma";
import { requireAdmin } from "@lib/auth";
import { purgePortfolioCache } from "@lib/revalidate";

export const dynamic = "force-dynamic";

const allowedFields = (data: any) => ({
  name: data.name,
  professionalTitle: data.professionalTitle,
  description: data.description,
  availability: data.availability,
  location: data.location,
  profileImage: data.profileImage,
  heroStats: data.heroStats,
  isActive: data.isActive ?? true,
  displayOrder: data.displayOrder === undefined ? undefined : Number(data.displayOrder),
});

// GET /api/admin/hero
export async function GET(req: NextRequest) {
  const auth = requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const heroes = await prisma.hero.findMany({
      orderBy: [{ displayOrder: "asc" }, { createdAt: "asc" }],
    });
    return NextResponse.json({ heroes });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to fetch hero sections" },
      { status: 500 }
    );
  }
}

// POST /api/admin/hero
export async function POST(req: NextRequest) {
  const auth = requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const data = await req.json();

    if (!data.name || !data.professionalTitle || !data.description) {
      return NextResponse.json(
        { error: "Name, professional title, and description are required." },
        { status: 400 }
      );
    }

    const hero = await prisma.hero.create({ data: allowedFields(data) });
    purgePortfolioCache();

    return NextResponse.json(
      { message: "Hero section added successfully", hero },
      { status: 201 }
    );
  } catch (err) {
    console.error("Create hero error:", err);
    return NextResponse.json(
      { error: "Failed to add hero section" },
      { status: 500 }
    );
  }
}