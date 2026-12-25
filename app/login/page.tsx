import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import LoginForm from "./LoginForm";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  const [user, userCount] = await Promise.all([getCurrentUser(), prisma.user.count()]);
  if (user) redirect("/dashboard");
  if (userCount === 0) redirect("/setup");

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-6">
          <span className="text-4xl" aria-hidden>
            🐑
          </span>
          <h1 className="text-2xl font-bold text-ink mt-2">SmartFleece</h1>
          <p className="text-sm text-muted">Sign in to the mill operations platform</p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
