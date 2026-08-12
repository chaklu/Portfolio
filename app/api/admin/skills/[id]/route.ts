import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@lib/prisma";
import { requireAdmin } from "@lib/auth";
import { purgePortfolioCache } from "@lib/revalidate";

export const dynamic = "force-dynamic";

// PUT /api/admin/skills/:id
export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const auth = requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const { id } = params;
    const data = await req.json();

    if (data.proficiency !== undefined) data.proficiency = Number(data.proficiency);
    if (data.displayOrder !== undefined) data.displayOrder = Number(data.displayOrder);

    const updated = await prisma.skill.update({
      where: { id },
      data,
    });

    purgePortfolioCache();

    return NextResponse.json({ message: "Skill updated successfully", skill: updated });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to update skill" },
      { status: 500 }
    );
  }
}

// DELETE /api/admin/skills/:id
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const auth = requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const { id } = params;
    await prisma.skill.delete({ where: { id } });
    purgePortfolioCache();
    return NextResponse.json({ message: "Skill deleted successfully" });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to delete skill" },
      { status: 500 }
    );
  }
}
