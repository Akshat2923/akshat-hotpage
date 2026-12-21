import { redirect } from "next/navigation";

/** One policy covers iOS and Android again. Kept so Google Play's link still lands on it. */
export default function DiscCollectionAndroidPrivacyPage() {
  redirect("/disc-collection/privacy");
}
