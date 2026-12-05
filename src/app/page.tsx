import { redirect } from "next/navigation";
import { AuthGate } from "@/components/AuthGate";
import { LearnerLanding } from "@/components/LearnerLanding";
import { LearnerProvider } from "@/components/LearnerProvider";
import { sanitizeNextPath } from "@/lib/local-auth";
import { getCurrentUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const user = await getCurrentUser();
  const { next } = await searchParams;
  const safeNext = sanitizeNextPath(next);

  if (!user) {
    return <AuthGate nextPath={safeNext} />;
  }

  if (safeNext !== "/") {
    redirect(safeNext);
  }

  return (
    <LearnerProvider user={user}>
      <LearnerLanding />
    </LearnerProvider>
  );
}
