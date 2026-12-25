import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import SetupForm from "./SetupForm";

export const dynamic = "force-dynamic";

export default async function SetupPage() {
  const userCount = await prisma.user.count();
  if (userCount > 0) redirect("/login");

  const requiresToken = process.env.NODE_ENV === "production";

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-6">
          <span className="text-4xl" aria-hidden>
            🐑
          </span>
          <h1 className="text-2xl font-bold text-ink mt-2">SmartFleece Setup</h1>
          <p className="text-sm text-muted">
            Create your mill owner account to begin with a clean workspace
          </p>
        </div>
        <SetupForm requiresToken={requiresToken} />
      </div>
    </div>
  );
}
