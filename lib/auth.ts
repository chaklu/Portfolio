import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export interface AdminPayload {
  id: string;
  email: string;
  role: string;
}

const JWT_SECRET = process.env.JWT_SECRET || "portfolio-jwt-secret-key-987654321";

export function signAdminToken(admin: { id: string; email: string; role: string }) {
  return jwt.sign(
    {
      id: admin.id,
      email: admin.email,
      role: admin.role,
    },
    JWT_SECRET,
    { expiresIn: "7d" }
  );
}

export function getAdminFromRequest(req: NextRequest): AdminPayload | null {
  const authHeader = req.headers.get("authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return null;
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as AdminPayload;
    if (decoded.role !== "ADMIN") {
      return null;
    }
    return decoded;
  } catch {
    return null;
  }
}

export function requireAdmin(req: NextRequest): NextResponse | AdminPayload {
  const admin = getAdminFromRequest(req);
  if (!admin) {
    return NextResponse.json(
      { error: "Access denied. Please log in again." },
      { status: 401 }
    );
  }
  return admin;
}
