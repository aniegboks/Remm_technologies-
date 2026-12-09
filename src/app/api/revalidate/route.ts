import { NextRequest, NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { timingSafeEqual } from "node:crypto";

export async function POST(request: NextRequest) {
  const expectedSecret = process.env.PRISMIC_REVALIDATE_SECRET;

  if (!expectedSecret) {
    console.error("PRISMIC_REVALIDATE_SECRET is not configured");

    return NextResponse.json(
      { error: "Server configuration error" },
      { status: 500 }
    );
  }

  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload" },
      { status: 400 }
    );
  }

  if (
    typeof payload !== "object" ||
    payload === null ||
    !("secret" in payload) ||
    typeof payload.secret !== "string"
  ) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  const receivedSecret = Buffer.from(payload.secret);
  const configuredSecret = Buffer.from(expectedSecret);

  const validSecret =
    receivedSecret.length === configuredSecret.length &&
    timingSafeEqual(receivedSecret, configuredSecret);

  if (!validSecret) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  revalidateTag("prismic", { expire: 0 });

  return NextResponse.json({
    revalidated: true,
    timestamp: new Date().toISOString(),
  });
}
