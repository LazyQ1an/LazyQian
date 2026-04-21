import { NextResponse } from "next/server";

export const runtime = "nodejs";

async function fetchWithTimeout(url: string, timeoutMs: number = 8000) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      signal: controller.signal,
      cache: "no-store",
    });
    return response;
  } finally {
    clearTimeout(timeout);
  }
}

export async function GET() {
  const apiKey = process.env.STEAM_API_KEY;
  const steamId = process.env.STEAM_ID;

  if (!apiKey || !steamId) {
    return NextResponse.json(
      { status: "offline" },
      { status: 200 },
    );
  }

  try {
    const url = `https://api.steampowered.com/ISteamUser/GetPlayerSummaries/v0002/?key=${apiKey}&steamids=${steamId}`;
    const response = await fetchWithTimeout(url);

    if (!response.ok) {
      return NextResponse.json({ status: "offline" }, { status: 200 });
    }

    const data = await response.json();
    const player = data.response?.players?.[0];

    if (!player) {
      return NextResponse.json({ status: "offline" }, { status: 200 });
    }

    const personaState = player.personastate;
    const gameExtraInfo = player.gameextrainfo || null;

    let status: "online" | "playing" | "offline" = "offline";
    if (personaState >= 1 && personaState <= 6) {
      status = gameExtraInfo ? "playing" : "online";
    }

    return NextResponse.json({
      status,
      game: gameExtraInfo,
      personaState,
      avatar: player.avatarmedium || player.avatar,
      personaname: player.personaname,
    });
  } catch {
    return NextResponse.json({ status: "offline" }, { status: 200 });
  }
}
