import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@lib/prisma";
import { getAdminFromRequest } from "@lib/auth";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const adminPayload = getAdminFromRequest(req);
    if (!adminPayload) {
      return NextResponse.json(
        { error: "Authentication session expired." },
        { status: 401 }
      );
    }

    const admin = await prisma.admin.findUnique({
      where: { id: adminPayload.id },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });

    if (!admin) {
      return NextResponse.json(
        { error: "Admin profile not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ admin });
  } catch (err) {
    return NextResponse.json(
      { error: "Error fetching admin profile." },
      { status: 500 }
    );
  }
}
