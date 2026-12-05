import { redirect } from "next/navigation";
import { LearnerProvider } from "@/components/LearnerProvider";
import { ProgressView } from "@/components/ProgressView";
import { getCurrentUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function ProgressPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/");

  return (
    <LearnerProvider user={user}>
      <ProgressView />
    </LearnerProvider>
  );
}
