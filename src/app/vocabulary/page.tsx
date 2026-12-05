import { redirect } from "next/navigation";
import { LearnerProvider } from "@/components/LearnerProvider";
import { VocabularyView } from "@/components/VocabularyView";
import { getCurrentUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function VocabularyPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/");

  return (
    <LearnerProvider user={user}>
      <VocabularyView />
    </LearnerProvider>
  );
}
