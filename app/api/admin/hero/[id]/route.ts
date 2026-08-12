import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@lib/prisma";
import { requireAdmin } from "@lib/auth";
import { purgePortfolioCache } from "@lib/revalidate";

export const dynamic = "force-dynamic";

const allowedFields = (data: any) => ({
  name: data.name,
  professionalTitle: data.professionalTitle,
  description: data.description,
  availability: data.availability,
  location: data.location,
  profileImage: data.profileImage,
  heroStats: data.heroStats,
  isActive: data.isActive ?? true,
  displayOrder: data.displayOrder === undefined ? undefined : Number(data.displayOrder),
});

// PUT /api/admin/hero/:id
export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const auth = requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const { id } = params;
    const data = await req.json();
    const fields = allowedFields(data);

    if (data.isActive) {
      await prisma.hero.updateMany({ data: { isActive: false } });
    }

    const updated = await prisma.hero.update({
      where: { id },
      data: fields,
    });

    purgePortfolioCache();

    return NextResponse.json({ message: "Hero section updated", hero: updated });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to update hero section" },
      { status: 500 }
    );
  }
}

// DELETE /api/admin/hero/:id
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const auth = requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const { id } = params;
    await prisma.hero.delete({ where: { id } });
    purgePortfolioCache();
    return NextResponse.json({ message: "Hero section deleted" });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to delete hero section" },
      { status: 500 }
    );
  }
}