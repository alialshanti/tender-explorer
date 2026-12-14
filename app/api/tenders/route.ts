import { type NextRequest, NextResponse } from "next/server";
import { getTenders } from "@/features/tenders/data";
import { queryTenders } from "@/features/tenders/query";
import { tenderQuerySchema } from "@/features/tenders/schema";

export function GET(request: NextRequest) {
  const query = tenderQuerySchema.parse(Object.fromEntries(request.nextUrl.searchParams));

  try {
    return NextResponse.json(queryTenders(getTenders(), query));
  } catch (error) {
    console.error("Failed to load tenders", error);
    return NextResponse.json({ error: "TENDERS_UNAVAILABLE" }, { status: 500 });
  }
}