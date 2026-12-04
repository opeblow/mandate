import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      error: "Authoritative policy evaluation is not configured.",
      code: "POLICY_EVALUATION_NOT_CONFIGURED",
      approvalAuthority: "none",
    },
    {
      status: 503,
      headers: { "Cache-Control": "no-store" },
    },
  );
}
