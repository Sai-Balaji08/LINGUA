import { redirect } from "next/navigation";
import { LearnerProvider } from "@/components/LearnerProvider";
import { LocalizedLessonPlayer } from "@/components/LocalizedLessonPlayer";
import { getCurrentUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function LessonPage({ params }: { params: Promise<{ lessonId: string }> }) {
  const user = await getCurrentUser();
  if (!user) redirect("/");

  const { lessonId } = await params;

  return (
    <LearnerProvider user={user}>
      <LocalizedLessonPlayer lessonId={lessonId} />
    </LearnerProvider>
  );
}
