import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    message: "Portfolio CMS API is running smoothly",
    timestamp: new Date(),
  });
}
