import { AuthGate } from "@/components/AuthGate";
import { LearnerLanding } from "@/components/LearnerLanding";
import { LearnerProvider } from "@/components/LearnerProvider";
import { getCurrentUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const user = await getCurrentUser();
  if (!user) {
    return <AuthGate />;
  }

  return (
    <LearnerProvider user={user}>
      <LearnerLanding />
    </LearnerProvider>
  );
}
