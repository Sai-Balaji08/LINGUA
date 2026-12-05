import { LearnerProvider } from "@/components/LearnerProvider";
import { LocalizedLessonPlayer } from "@/components/LocalizedLessonPlayer";
import { requireSession } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function LessonPage({ params }: { params: Promise<{ lessonId: string }> }) {
  const { lessonId } = await params;
  const user = await requireSession(`/learn/${encodeURIComponent(lessonId)}`);

  return (
    <LearnerProvider user={user}>
      <LocalizedLessonPlayer lessonId={lessonId} />
    </LearnerProvider>
  );
}
