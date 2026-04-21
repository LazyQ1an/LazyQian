import { NextResponse } from "next/server";

function getHeaders() {
  const token = process.env.GITHUB_TOKEN;
  return {
    Accept: "application/vnd.github.v3+json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export async function GET() {
  const username = process.env.GITHUB_USERNAME || "LuckinMing";

  try {
    const reposRes = await fetch(
      `https://api.github.com/users/${username}/repos?per_page=100&sort=updated`,
      {
        headers: getHeaders(),
        next: { revalidate: 3600 },
      },
    );

    if (!reposRes.ok) {
      return NextResponse.json(
        { error: "GitHub API request failed" },
        { status: reposRes.status },
      );
    }

    const repos = await reposRes.json();

    const validRepos = repos.filter(
      (repo: any) => !repo.fork && !repo.archived && repo.languages_url,
    );

    const languageTotals: Record<string, number> = {};

    await Promise.all(
      validRepos.map(async (repo: any) => {
        try {
          const langRes = await fetch(repo.languages_url, {
            headers: getHeaders(),
          });
          if (langRes.ok) {
            const langs = await langRes.json();
            for (const [lang, bytes] of Object.entries(langs)) {
              languageTotals[lang] =
                (languageTotals[lang] || 0) + (bytes as number);
            }
          }
        } catch {
          // Skip if individual repo fails
        }
      }),
    );

    const totalBytes = Object.values(languageTotals).reduce(
      (sum, bytes) => sum + bytes,
      0,
    );

    if (totalBytes === 0) {
      return NextResponse.json([]);
    }

    const languages = Object.entries(languageTotals)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, bytes]) => ({
        name,
        value: Math.round((bytes / totalBytes) * 100 * 10) / 10,
      }));

    return NextResponse.json(languages);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch language stats" },
      { status: 500 },
    );
  }
}
