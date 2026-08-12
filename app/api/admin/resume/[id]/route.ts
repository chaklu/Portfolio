import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@lib/prisma";
import { requireAdmin } from "@lib/auth";
import { purgePortfolioCache } from "@lib/revalidate";

export const dynamic = "force-dynamic";

// DELETE /api/admin/resume/:id
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const auth = requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const { id } = params;
    await prisma.resume.delete({ where: { id } });
    purgePortfolioCache();
    return NextResponse.json({ message: "Resume deleted" });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to delete resume" },
      { status: 500 }
    );
  }
}
