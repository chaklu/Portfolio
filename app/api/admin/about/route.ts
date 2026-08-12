import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@lib/prisma";
import { requireAdmin } from "@lib/auth";
import { purgePortfolioCache } from "@lib/revalidate";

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

    const allowed = {
      name: data.name,
      professionalTitle: data.professionalTitle,
      shortBio: data.shortBio,
      longBio: data.longBio,
      secondParagraph: data.secondParagraph,
      eyebrow: data.eyebrow,
      sectionTitle: data.sectionTitle,
      profileImage: data.profileImage,
      location: data.location,
      email: data.email,
      phone: data.phone,
      availability: data.availability,
      heroStats: data.heroStats,
    };

    let updated;
    if (existing) {
      updated = await prisma.about.update({
        where: { id: existing.id },
        data: allowed,
      });
    } else {
      updated = await prisma.about.create({ data: allowed });
    }

    // Keep the active hero in sync so About edits show on the landing page.
    const hero = await prisma.hero.findFirst({ where: { isActive: true } });
    if (hero) {
      await prisma.hero.update({
        where: { id: hero.id },
        data: {
          name: allowed.name ?? hero.name,
          professionalTitle: allowed.professionalTitle ?? hero.professionalTitle,
          description: allowed.shortBio || allowed.longBio || hero.description,
          profileImage: allowed.profileImage || hero.profileImage,
          location: allowed.location || hero.location,
          availability: allowed.availability || hero.availability,
          heroStats: allowed.heroStats || hero.heroStats,
        },
      });
    }

    purgePortfolioCache();

    return NextResponse.json({
      message: "About information updated successfully",
      about: updated,
    });
  } catch (err) {
    console.error("Update about error:", err);
    return NextResponse.json(
      { error: "Failed to update about information" },
      { status: 500 }
    );
  }
}
