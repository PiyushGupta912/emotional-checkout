import { NextResponse } from "next/server";

import { createPrivatePlaylist, addPlaylistItems } from "@/lib/spotify";
import { getValidSpotifyAccessToken } from "@/lib/spotify-session";
import type { MoodKey } from "@/lib/types";

export async function POST(request: Request) {
  const accessToken = await getValidSpotifyAccessToken();

  if (!accessToken) {
    return NextResponse.json({ error: "Spotify login required." }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      mood: MoodKey;
      uris: string[];
      createdAt: string;
    };

    const date = body.createdAt.slice(0, 10);
    const moodLabel = body.mood.charAt(0).toUpperCase() + body.mood.slice(1);
    const name = `Emotional Checkout | ${moodLabel} | ${date}`;
    const description = `Cashier-style mood receipt generated on ${date}.`;
    const playlist = await createPrivatePlaylist(accessToken, name, description);
    await addPlaylistItems(accessToken, playlist.id, body.uris);

    return NextResponse.json({
      id: playlist.id,
      url: playlist.external_urls.spotify,
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Unable to save playlist.",
      },
      { status: 400 },
    );
  }
}


