import { and, eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { getDb } from "@/db/client";
import { applications } from "@/db/schema";
import { updateApplicationSchema } from "@/lib/validation";

type Context = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Context) {
  const userId = request.headers.get("x-user-id");
  if (!userId) return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  const parsed = updateApplicationSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 422 });
  const { id } = await params;
  const { role, location, source, status, jobUrl, jobDescription, archived, nextActionAt } = parsed.data;
  const changes = { role, location, source, status, jobUrl, jobDescription, archived };
  const [updated] = await getDb().update(applications).set({
    ...changes,
    nextActionAt: nextActionAt === null ? null : nextActionAt ? new Date(nextActionAt) : undefined,
    updatedAt: new Date(),
  })
    .where(and(eq(applications.id, id), eq(applications.userId, userId))).returning();
  if (!updated) return NextResponse.json({ error: "Application not found." }, { status: 404 });
  return NextResponse.json({ data: updated });
}

export async function DELETE(request: Request, { params }: Context) {
  const userId = request.headers.get("x-user-id");
  if (!userId) return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  const { id } = await params;
  const [archived] = await getDb().update(applications).set({ archived: true, updatedAt: new Date() })
    .where(and(eq(applications.id, id), eq(applications.userId, userId))).returning({ id: applications.id });
  if (!archived) return NextResponse.json({ error: "Application not found." }, { status: 404 });
  return new NextResponse(null, { status: 204 });
}
