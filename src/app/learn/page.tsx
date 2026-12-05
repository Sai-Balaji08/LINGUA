import { CourseMapView } from "@/components/CourseMapView";
import { LearnerProvider } from "@/components/LearnerProvider";
import { requireSession } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function LearnPage() {
  const user = await requireSession("/learn");

  return (
    <LearnerProvider user={user}>
      <CourseMapView />
    </LearnerProvider>
  );
}
