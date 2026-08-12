import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@lib/prisma";
import { requireAdmin } from "@lib/auth";
import { purgePortfolioCache } from "@lib/revalidate";

export const dynamic = "force-dynamic";

// PUT /api/admin/experience/:id
export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const auth = requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const { id } = params;
    const data = await req.json();

    if (data.displayOrder !== undefined) data.displayOrder = Number(data.displayOrder);

    const updated = await prisma.experience.update({
      where: { id },
      data,
    });

    purgePortfolioCache();

    return NextResponse.json({ message: "Experience entry updated", experience: updated });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to update experience" },
      { status: 500 }
    );
  }
}

// DELETE /api/admin/experience/:id
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const auth = requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const { id } = params;
    await prisma.experience.delete({ where: { id } });
    purgePortfolioCache();
    return NextResponse.json({ message: "Experience deleted successfully" });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to delete experience" },
      { status: 500 }
    );
  }
}
