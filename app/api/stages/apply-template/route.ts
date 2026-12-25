import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { apiUser, unauthorized, forbidden } from "@/lib/auth";
import { DEFAULT_STAGES } from "@/lib/constants";

/**
 * Loads the 16 default fiber-processing stages only when the mill has 0 stages.
 * Never overwrites custom stages.
 */
export async function POST() {
  const user = await apiUser();
  if (!user) return unauthorized();
  if (user.role !== "OWNER") return forbidden("Only the mill owner can configure stages");

  const stages = await prisma.$transaction(async (tx) => {
    const existing = await tx.stage.count();
    if (existing > 0) return null;

    await tx.stage.createMany({
      data: DEFAULT_STAGES.map((def, i) => ({
        name: def.name,
        sequence: i,
        optional: def.optional ?? false,
        expectedLossPct: def.expectedLossPct ?? 0,
      })),
    });

    return tx.stage.findMany({ orderBy: { sequence: "asc" } });
  }, { maxWait: 10_000, timeout: 20_000 });

  if (!stages) {
    return NextResponse.json(
      { error: "Production stages already exist. Edit or reorder the existing pipeline." },
      { status: 409 }
    );
  }

  return NextResponse.json({ stages }, { status: 201 });
}
