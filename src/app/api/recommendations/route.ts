import { NextResponse } from "next/server";

import { buildReceiptResult } from "@/lib/recommendations";
import type { RecommendationRequest } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as RecommendationRequest;
    const result = await buildReceiptResult(body);
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Unable to generate recommendations.",
      },
      { status: 400 },
    );
  }
}
