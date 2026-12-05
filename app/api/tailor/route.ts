import { NextResponse } from "next/server";
import { analyzeTailoring } from "@/lib/tailoring";
import { tailorResumeSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const parsed = tailorResumeSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 422 });
  return NextResponse.json(analyzeTailoring(parsed.data.resume, parsed.data.jobDescription));
}
