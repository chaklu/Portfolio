import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@lib/prisma";
import { requireAdmin } from "@lib/auth";
import { purgePortfolioCache } from "@lib/revalidate";

export const dynamic = "force-dynamic";

// PUT /api/admin/tech-stack/:id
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

    const updated = await prisma.techStack.update({
      where: { id },
      data,
    });

    purgePortfolioCache();

    return NextResponse.json({ message: "Tech stack item updated", tech: updated });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to update tech stack item" },
      { status: 500 }
    );
  }
}

// DELETE /api/admin/tech-stack/:id
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const auth = requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const { id } = params;
    await prisma.techStack.delete({ where: { id } });
    purgePortfolioCache();
    return NextResponse.json({ message: "Tech stack item deleted" });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to delete tech stack item" },
      { status: 500 }
    );
  }
}
