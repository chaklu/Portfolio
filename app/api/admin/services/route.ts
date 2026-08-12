import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@lib/prisma";
import { requireAdmin } from "@lib/auth";
import { purgePortfolioCache } from "@lib/revalidate";

export const dynamic = "force-dynamic";

// GET /api/admin/services
export async function GET(req: NextRequest) {
  const auth = requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const services = await prisma.service.findMany({
      orderBy: [{ displayOrder: "asc" }],
    });
    return NextResponse.json({ services });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to fetch services" },
      { status: 500 }
    );
  }
}

// POST /api/admin/services
export async function POST(req: NextRequest) {
  const auth = requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const { title, subtitle, description, skills, icon, displayOrder, isActive } = await req.json();

    if (!title || !description) {
      return NextResponse.json(
        { error: "Service title and description are required." },
        { status: 400 }
      );
    }

    const service = await prisma.service.create({
      data: {
        title,
        subtitle: subtitle || "Service Offering",
        description,
        skills: skills || "",
        icon: icon || null,
        displayOrder: Number(displayOrder) || 0,
        isActive: isActive ?? true,
      },
    });

    purgePortfolioCache();

    return NextResponse.json(
      { message: "Service added successfully", service },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to add service" },
      { status: 500 }
    );
  }
}
