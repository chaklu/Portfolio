import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@lib/prisma";
import { requireAdmin } from "@lib/auth";
import { purgePortfolioCache } from "@lib/revalidate";

export const dynamic = "force-dynamic";

// PUT /api/admin/resume/:id/active
export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const auth = requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const { id } = params;

    await prisma.resume.updateMany({ data: { isActive: false } });

    const activeResume = await prisma.resume.update({
      where: { id },
      data: { isActive: true },
    });

    purgePortfolioCache();

    return NextResponse.json({ message: "Active resume updated", resume: activeResume });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to set active resume" },
      { status: 500 }
    );
  }
}
