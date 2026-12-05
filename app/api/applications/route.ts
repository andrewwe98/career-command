import { and, desc, eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { getDb } from "@/db/client";
import { applications, companies } from "@/db/schema";
import { createApplicationSchema } from "@/lib/validation";

function userId(request: Request) {
  return request.headers.get("x-user-id");
}

export async function GET(request: Request) {
  const id = userId(request);
  if (!id) return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  const db = getDb();
  const rows = await db.select({
    id: applications.id, role: applications.role, status: applications.status, source: applications.source,
    location: applications.location, appliedAt: applications.appliedAt, nextActionAt: applications.nextActionAt,
    company: companies.name,
  }).from(applications).innerJoin(companies, eq(applications.companyId, companies.id))
    .where(and(eq(applications.userId, id), eq(applications.archived, false))).orderBy(desc(applications.updatedAt));
  return NextResponse.json({ data: rows });
}

export async function POST(request: Request) {
  const id = userId(request);
  if (!id) return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  const parsed = createApplicationSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 422 });
  const db = getDb();
  const input = parsed.data;
  const [existing] = await db.select({ id: companies.id }).from(companies)
    .where(and(eq(companies.userId, id), eq(companies.name, input.company))).limit(1);
  const companyId = existing?.id ?? (await db.insert(companies).values({ userId: id, name: input.company }).returning({ id: companies.id }))[0].id;
  const [application] = await db.insert(applications).values({
    userId: id, companyId, role: input.role, location: input.location || null, source: input.source,
    jobUrl: input.jobUrl || null, jobDescription: input.jobDescription || null, status: input.status,
    appliedAt: input.status === "applied" ? new Date().toISOString().slice(0, 10) : null,
  }).returning();
  return NextResponse.json({ data: application }, { status: 201 });
}
