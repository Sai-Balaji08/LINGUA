import { redirect } from "next/navigation";

export default function ReviewRedirectPage() {
  redirect("/vocabulary?mode=review");
}
