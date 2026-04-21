import { NextResponse } from "next/server";

export async function GET() {
  try {
    const username = process.env.GITHUB_USERNAME || "LuckinMing";
    const res = await fetch(
      `https://api.github.com/users/${username}/repos?per_page=100&sort=updated`,
      {
        headers: {
          Accept: "application/vnd.github.v3+json",
          ...(process.env.GITHUB_TOKEN
            ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
            : {}),
        },
        next: { revalidate: 3600 },
      },
    );

    if (!res.ok) {
      return NextResponse.json(
        { error: "GitHub API request failed" },
        { status: res.status },
      );
    }

    const repos = await res.json();

    const filtered = repos
      .filter(
        (repo: any) =>
          !repo.fork &&
          repo.description &&
          !repo.archived &&
          repo.name.toLowerCase() !== "lazyq1an",
      )
      .sort(
        (a: any, b: any) =>
          (b.stargazers_count || 0) - (a.stargazers_count || 0),
      )
      .slice(0, 6);

    const projects = filtered.map((repo: any) => ({
      name: repo.name,
      description: repo.description,
      html_url: repo.html_url,
      language: repo.language,
      stargazers_count: repo.stargazers_count,
      updated_at: repo.updated_at,
      topics: repo.topics || [],
    }));

    return NextResponse.json(projects);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch projects" },
      { status: 500 },
    );
  }
}
