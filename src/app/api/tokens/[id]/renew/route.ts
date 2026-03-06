import { NextRequest, NextResponse } from "next/server";
import { tokens } from "@/lib/data";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const token = tokens.find((t) => t.id === id);

  if (!token) {
    return NextResponse.json({ error: "Token not found" }, { status: 404 });
  }

  // Stub renewal: set expiry to +30 days from now, status to active
  const newExpiry = new Date();
  newExpiry.setDate(newExpiry.getDate() + 30);

  token.expiryDate = newExpiry.toISOString();
  token.status = "active";

  return NextResponse.json(token);
}
