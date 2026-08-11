import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@lib/prisma";
import { requireAdmin } from "@lib/auth";

export const dynamic = "force-dynamic";

// DELETE /api/admin/messages/:id
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const auth = requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const { id } = params;
    await prisma.contactMessage.delete({ where: { id } });
    return NextResponse.json({ message: "Message deleted successfully" });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to delete message" },
      { status: 500 }
    );
  }
}
