import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@lib/prisma";
import { requireAdmin } from "@lib/auth";
import { purgePortfolioCache } from "@lib/revalidate";

export const dynamic = "force-dynamic";

// GET /api/admin/skills
export async function GET(req: NextRequest) {
  const auth = requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const skills = await prisma.skill.findMany({
      orderBy: [{ displayOrder: "asc" }, { createdAt: "desc" }],
    });
    return NextResponse.json({ skills });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to fetch skills" },
      { status: 500 }
    );
  }
}

// POST /api/admin/skills
export async function POST(req: NextRequest) {
  const auth = requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const { name, category, proficiency, icon, displayOrder, isActive } = await req.json();

    if (!name || !category) {
      return NextResponse.json(
        { error: "Skill name and category are required." },
        { status: 400 }
      );
    }

    const skill = await prisma.skill.create({
      data: {
        name,
        category,
        proficiency: Number(proficiency) || 85,
        icon: icon || null,
        displayOrder: Number(displayOrder) || 0,
        isActive: isActive ?? true,
      },
    });

    purgePortfolioCache();

    return NextResponse.json(
      { message: "Skill added successfully", skill },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to add skill" },
      { status: 500 }
    );
  }
}
