import { redirect } from "next/navigation";

/** iOS and Android share one page again. Kept so old links still land on it. */
export default function DiscCollectionAndroidPage() {
  redirect("/disc-collection");
}
