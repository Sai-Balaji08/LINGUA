import { LearnerProvider } from "@/components/LearnerProvider";
import { ProgressView } from "@/components/ProgressView";
import { requireSession } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function ProgressPage() {
  const user = await requireSession("/progress");

  return (
    <LearnerProvider user={user}>
      <ProgressView />
    </LearnerProvider>
  );
}
