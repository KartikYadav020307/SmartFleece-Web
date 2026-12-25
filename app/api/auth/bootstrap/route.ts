import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { createSession, hashPassword } from "@/lib/auth";
import { DEFAULT_STAGES } from "@/lib/constants";
import { bootstrapOwnerSchema, firstIssue } from "@/lib/validation";

/**
 * First-owner bootstrap for a fresh, empty database (0 existing users).
 * Fails closed once any user exists; in production also requires
 * SMARTFLEECE_BOOTSTRAP_TOKEN.
 */
export async function POST(req: Request) {
  if (process.env.NODE_ENV === "production") {
    const expected = process.env.SMARTFLEECE_BOOTSTRAP_TOKEN?.trim();
    if (!expected) {
      return NextResponse.json(
        { error: "Owner setup is disabled in production without SMARTFLEECE_BOOTSTRAP_TOKEN." },
        { status: 403 }
      );
    }
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = bootstrapOwnerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: firstIssue(parsed.error) }, { status: 400 });
  }

  if (process.env.NODE_ENV === "production") {
    const expected = process.env.SMARTFLEECE_BOOTSTRAP_TOKEN?.trim();
    const provided =
      parsed.data.bootstrapToken?.trim() ||
      req.headers.get("x-bootstrap-token")?.trim() ||
      "";
    if (!expected || provided !== expected) {
      return NextResponse.json({ error: "Invalid bootstrap token." }, { status: 403 });
    }
  }

  const passwordHash = await hashPassword(parsed.data.password);

  try {
    const owner = await prisma.$transaction(async (tx) => {
      const existingUsers = await tx.user.count();
      if (existingUsers > 0) {
        throw new Error("BOOTSTRAP_LOCKED");
      }

      const created = await tx.user.create({
        data: {
          name: parsed.data.name,
          email: parsed.data.email,
          passwordHash,
          role: "OWNER",
          isSample: false,
        },
      });

      if (parsed.data.loadDefaultStages) {
        const existingStages = await tx.stage.count();
        if (existingStages === 0) {
          await tx.stage.createMany({
            data: DEFAULT_STAGES.map((def, i) => ({
              name: def.name,
              sequence: i,
              optional: def.optional ?? false,
              expectedLossPct: def.expectedLossPct ?? 0,
            })),
          });
        }
      }

      return created;
    }, { maxWait: 10_000, timeout: 20_000 });

    await createSession(owner.id);
    return NextResponse.json(
      { ok: true, id: owner.id, name: owner.name, role: owner.role },
      { status: 201 }
    );
  } catch (err: unknown) {
    if (err instanceof Error && err.message === "BOOTSTRAP_LOCKED") {
      return NextResponse.json(
        { error: "Setup is already completed. Sign in with an existing account." },
        { status: 403 }
      );
    }
    throw err;
  }
}
