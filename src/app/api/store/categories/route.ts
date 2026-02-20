import { NextResponse } from "next/server";

import { buildApiUrl } from "@/lib/server/api-env";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  try {
    const response = await fetch(buildApiUrl("/categories", searchParams), {
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "Failed to fetch categories." },
        { status: response.status },
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { error: "Failed to reach category service." },
      { status: 502 },
    );
  }
}
