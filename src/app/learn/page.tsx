import { redirect } from "next/navigation";
import { CourseMapView } from "@/components/CourseMapView";
import { LearnerProvider } from "@/components/LearnerProvider";
import { getCurrentUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function LearnPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/");

  return (
    <LearnerProvider user={user}>
      <CourseMapView />
    </LearnerProvider>
  );
}
