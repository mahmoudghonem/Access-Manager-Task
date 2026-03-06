import { NextRequest, NextResponse } from "next/server";
import { tokens } from "@/lib/data";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const token = tokens.find((t) => t.id === id);

  if (!token) {
    return NextResponse.json({ error: "Token not found" }, { status: 404 });
  }

  return NextResponse.json({ rawToken: token.rawToken });
}
