import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@lib/prisma";
import { requireAdmin } from "@lib/auth";

export const dynamic = "force-dynamic";

// PUT /api/admin/messages/:id/read
export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const auth = requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const { id } = params;
    const { isRead } = await req.json();

    const updated = await prisma.contactMessage.update({
      where: { id },
      data: { isRead: isRead ?? true },
    });

    return NextResponse.json({ message: "Message status updated", contact: updated });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to update message status" },
      { status: 500 }
    );
  }
}
