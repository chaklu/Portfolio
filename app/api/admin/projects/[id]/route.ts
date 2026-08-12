import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@lib/prisma";
import { requireAdmin } from "@lib/auth";
import { purgePortfolioCache } from "@lib/revalidate";

export const dynamic = "force-dynamic";

// PUT /api/admin/projects/:id
export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const auth = requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const { id } = params;
    const data = await req.json();

    if (data.displayOrder !== undefined) {
      data.displayOrder = Number(data.displayOrder);
    }

    const updated = await prisma.project.update({
      where: { id },
      data,
    });

    purgePortfolioCache();

    return NextResponse.json({
      message: "Project updated successfully",
      project: updated,
    });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to update project" },
      { status: 500 }
    );
  }
}

// DELETE /api/admin/projects/:id
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const auth = requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const { id } = params;
    await prisma.project.delete({ where: { id } });
    purgePortfolioCache();
    return NextResponse.json({ message: "Project deleted successfully" });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to delete project" },
      { status: 500 }
    );
  }
}
