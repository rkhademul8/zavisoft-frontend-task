import { NextResponse } from "next/server";

import { buildApiUrl } from "@/lib/server/api-env";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  try {
    const response = await fetch(buildApiUrl("/products", searchParams), {
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "Failed to fetch products." },
        { status: response.status },
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { error: "Failed to reach product service." },
      { status: 502 },
    );
  }
}
