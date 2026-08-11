import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@lib/prisma";
import { requireAdmin } from "@lib/auth";

export const dynamic = "force-dynamic";

// GET /api/admin/about
export async function GET(req: NextRequest) {
  const auth = requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    let about = await prisma.about.findFirst();
    if (!about) {
      about = await prisma.about.create({
        data: {
          name: "Chaudhary Hassan Abbas",
          professionalTitle: "Full Stack Engineer & AI Developer",
          shortBio: "Building real-time voice AI and full stack applications.",
          longBio: "Full stack engineer and co-founder of CallHQ.ai.",
        },
      });
    }
    return NextResponse.json({ about });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to fetch about information" },
      { status: 500 }
    );
  }
}

// PUT /api/admin/about
export async function PUT(req: NextRequest) {
  const auth = requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const existing = await prisma.about.findFirst();
    const data = await req.json();

    let updated;
    if (existing) {
      updated = await prisma.about.update({
        where: { id: existing.id },
        data,
      });
    } else {
      updated = await prisma.about.create({ data });
    }

    return NextResponse.json({
      message: "About information updated successfully",
      about: updated,
    });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to update about information" },
      { status: 500 }
    );
  }
}
