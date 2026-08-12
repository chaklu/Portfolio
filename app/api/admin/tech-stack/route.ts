import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@lib/prisma";
import { requireAdmin } from "@lib/auth";
import { purgePortfolioCache } from "@lib/revalidate";

export const dynamic = "force-dynamic";

// GET /api/admin/tech-stack
export async function GET(req: NextRequest) {
  const auth = requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const techStack = await prisma.techStack.findMany({
      orderBy: [{ displayOrder: "asc" }, { createdAt: "desc" }],
    });
    return NextResponse.json({ techStack });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to fetch tech stack" },
      { status: 500 }
    );
  }
}

// POST /api/admin/tech-stack
export async function POST(req: NextRequest) {
  const auth = requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const { name, imageUrl, displayOrder, isActive } = await req.json();

    if (!name || !imageUrl) {
      return NextResponse.json(
        { error: "Tech name and image URL are required." },
        { status: 400 }
      );
    }

    const tech = await prisma.techStack.create({
      data: {
        name,
        imageUrl,
        displayOrder: Number(displayOrder) || 0,
        isActive: isActive ?? true,
      },
    });

    purgePortfolioCache();

    return NextResponse.json(
      { message: "Tech stack item added successfully", tech },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to add tech stack item" },
      { status: 500 }
    );
  }
}
