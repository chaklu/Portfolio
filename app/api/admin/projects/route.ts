import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@lib/prisma";
import { requireAdmin } from "@lib/auth";
import { purgePortfolioCache } from "@lib/revalidate";

export const dynamic = "force-dynamic";

// GET /api/admin/projects
export async function GET(req: NextRequest) {
  const auth = requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const projects = await prisma.project.findMany({
      orderBy: [{ displayOrder: "asc" }, { createdAt: "desc" }],
    });
    return NextResponse.json({ projects });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to fetch projects" },
      { status: 500 }
    );
  }
}

// POST /api/admin/projects
export async function POST(req: NextRequest) {
  const auth = requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const {
      title,
      slug,
      category,
      description,
      image,
      link,
      githubUrl,
      role,
      overview,
      problem,
      solution,
      impact,
      tools,
      featured,
      status,
      displayOrder,
    } = await req.json();

    if (!title || !description || !image || !link) {
      return NextResponse.json(
        { error: "Title, description, image URL, and live link are required." },
        { status: 400 }
      );
    }

    const generatedSlug =
      slug || title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");

    const project = await prisma.project.create({
      data: {
        title,
        slug: generatedSlug,
        category: category || "Full Stack Project",
        description,
        image,
        link,
        githubUrl: githubUrl || null,
        role: role || "Full Stack Engineer",
        overview: overview || description,
        problem: problem || "Need for automated digital workflows.",
        solution: solution || "Engineered end-to-end digital application.",
        impact: impact || "Streamlined process and increased efficiency.",
        tools: tools || "React, TypeScript, Node.js",
        featured: featured ?? false,
        status: status || "PUBLISHED",
        displayOrder: Number(displayOrder) || 0,
      },
    });

    purgePortfolioCache();

    return NextResponse.json(
      { message: "Project created successfully", project },
      { status: 201 }
    );
  } catch (err) {
    console.error("Create project error:", err);
    return NextResponse.json(
      { error: "Failed to create project" },
      { status: 500 }
    );
  }
}
