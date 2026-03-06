import { NextRequest, NextResponse } from "next/server";
import { tokens } from "@/lib/data";
import { Token } from "@/lib/types";
import { SERVICES, TOKEN_STATUSES } from "@/lib/constants";

const validServices = SERVICES.map((s) => s.toLowerCase());
const validStatuses = TOKEN_STATUSES.map((s) => s.toLowerCase());

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const service = searchParams.get("service");
  const status = searchParams.get("status");

  if (service && !validServices.includes(service.toLowerCase())) {
    return NextResponse.json(
      { error: `Invalid service "${service}". Valid values: ${SERVICES.join(", ")}` },
      { status: 400 }
    );
  }

  if (status && !validStatuses.includes(status.toLowerCase())) {
    return NextResponse.json(
      { error: `Invalid status "${status}". Valid values: ${TOKEN_STATUSES.join(", ")}` },
      { status: 400 }
    );
  }

  let filtered = tokens;

  if (service) {
    filtered = filtered.filter(
      (t) => t.serviceName.toLowerCase() === service.toLowerCase()
    );
  }

  if (status) {
    filtered = filtered.filter(
      (t) => t.status.toLowerCase() === status.toLowerCase()
    );
  }

  // Strip rawToken — client only gets masked version
  const safe: Token[] = filtered.map(({ rawToken: _, ...rest }) => rest);

  return NextResponse.json(safe);
}
