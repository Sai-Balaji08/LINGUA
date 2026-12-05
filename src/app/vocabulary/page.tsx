import { LearnerProvider } from "@/components/LearnerProvider";
import { VocabularyView } from "@/components/VocabularyView";
import { requireSession } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function VocabularyPage() {
  const user = await requireSession("/vocabulary");

  return (
    <LearnerProvider user={user}>
      <VocabularyView />
    </LearnerProvider>
  );
}
