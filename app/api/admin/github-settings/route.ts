import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@lib/prisma";
import { requireAdmin } from "@lib/auth";
import { purgePortfolioCache } from "@lib/revalidate";

export const dynamic = "force-dynamic";

type GithubRepo = {
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  pushed_at: string;
};

async function fetchAllRepos(username: string): Promise<GithubRepo[]> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${encodeURIComponent(
        username
      )}/repos?per_page=100&sort=updated&type=all`,
      { next: { revalidate: 300 } }
    );
    if (!res.ok) return [];
    const repos: any[] = await res.json();
    return repos
      .filter((r) => !r.private)
      .map((r) => ({
        name: r.name,
        full_name: r.full_name,
        html_url: r.html_url,
        description: r.description,
        language: r.language,
        stargazers_count: r.stargazers_count ?? 0,
        forks_count: r.forks_count ?? 0,
        updated_at: r.updated_at,
        pushed_at: r.pushed_at,
      }))
      .sort((a, b) => (b.pushed_at ?? "").localeCompare(a.pushed_at ?? ""));
  } catch {
    return [];
  }
}

// GET /api/admin/github-settings
export async function GET(req: NextRequest) {
  const auth = requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    let github = await prisma.githubSettings.findFirst();
    if (!github) {
      github = await prisma.githubSettings.create({
        data: {
          username: "chaklu",
          repoCount: 6,
          sectionTitle: "GitHub Activity",
          isActive: true,
        },
      });
    }

    const repos = await fetchAllRepos(github.username);
    return NextResponse.json({ github, repos });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to fetch GitHub settings" },
      { status: 500 }
    );
  }
}

// PUT /api/admin/github-settings
export async function PUT(req: NextRequest) {
  const auth = requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const existing = await prisma.githubSettings.findFirst();
    const data = await req.json();

    const selectedRepos = Array.isArray(data.selectedRepos)
      ? data.selectedRepos.filter((n: unknown): n is string => typeof n === "string")
      : undefined;

    const fields: any = {
      username: data.username ?? existing?.username,
      sectionTitle: data.sectionTitle ?? existing?.sectionTitle,
      isActive: data.isActive ?? existing?.isActive,
    };
    if (selectedRepos !== undefined) fields.selectedRepos = selectedRepos;

    let updated;
    if (existing) {
      updated = await prisma.githubSettings.update({
        where: { id: existing.id },
        data: fields,
      });
    } else {
      updated = await prisma.githubSettings.create({
        data: {
          username: data.username || "chaklu",
          sectionTitle: data.sectionTitle || "GitHub Activity",
          isActive: data.isActive ?? true,
          selectedRepos: selectedRepos ?? [],
        },
      });
    }

    purgePortfolioCache();

    return NextResponse.json({
      message: "GitHub settings updated successfully",
      github: updated,
    });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to update GitHub settings" },
      { status: 500 }
    );
  }
}
