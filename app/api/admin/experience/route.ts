import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@lib/prisma";
import { requireAdmin } from "@lib/auth";
import { purgePortfolioCache } from "@lib/revalidate";

export const dynamic = "force-dynamic";

// GET /api/admin/experience
export async function GET(req: NextRequest) {
  const auth = requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const experience = await prisma.experience.findMany({
      orderBy: [{ displayOrder: "asc" }, { createdAt: "desc" }],
    });
    return NextResponse.json({ experience });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to fetch experience" },
      { status: 500 }
    );
  }
}

// POST /api/admin/experience
export async function POST(req: NextRequest) {
  const auth = requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const { company, position, description, startDate, endDate, isCurrent, companyLogo, displayOrder } =
      await req.json();

    if (!company || !position || !description || !startDate) {
      return NextResponse.json(
        { error: "Company, position, description, and start date are required." },
        { status: 400 }
      );
    }

    const exp = await prisma.experience.create({
      data: {
        company,
        position,
        description,
        startDate,
        endDate: endDate || null,
        isCurrent: isCurrent ?? false,
        companyLogo: companyLogo || null,
        displayOrder: Number(displayOrder) || 0,
      },
    });

    purgePortfolioCache();

    return NextResponse.json(
      { message: "Experience entry added successfully", experience: exp },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to add experience entry" },
      { status: 500 }
    );
  }
}
