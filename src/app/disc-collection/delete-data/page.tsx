import { H1 } from "@/components/ui/H1";
import { H2 } from "@/components/ui/H2";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Disc Collection — Delete Your Data",
  description: "How to delete your Disc Collection data, on iPhone, iPad and Android.",
};

function Email() {
  return (
    <a href="mailto:akshatcanbuild@gmail.com" className="text-primary hover:underline">
      akshatcanbuild@gmail.com
    </a>
  );
}

/** Just the steps, for app stores that want them on a page of their own. */
export default function DiscCollectionDeleteDataPage() {
  return (
    <section className="max-w-2xl space-y-8">
      <div className="space-y-1">
        <H1>Delete Your Data</H1>
        <p className="text-sm text-muted-foreground">Disc Collection, by Akshat Saladi</p>
      </div>

      <div className="space-y-2">
        <H2>In the App</H2>
        <ol className="list-decimal space-y-1 pl-5 text-muted-foreground">
          <li>Open Disc Collection and tap the Profile button at the top.</li>
          <li>Tap Your Data.</li>
          <li>Tap Delete All Data, then confirm.</li>
        </ol>
        <p className="text-muted-foreground">
          It works the same on iPhone, iPad and Android. If you&apos;re signed in, it needs a
          connection, so everything in the Gallery is deleted too.
        </p>
      </div>

      <div className="space-y-2">
        <H2>What&apos;s Deleted</H2>
        <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Your collection: every case, its photos and everything you logged</li>
          <li>Your wish list, the cases waiting to be captured, and your reactions</li>
          <li>Every case you&apos;ve put on display in the Gallery</li>
          <li>Your hearts, owns, flames and Regulars, which other collectors could see</li>
          <li>Your Collector Tag, which anyone can then choose</li>
          <li>The collectors you blocked and the posts you hid</li>
        </ul>
        <p className="text-muted-foreground">
          It&apos;s deleted straight away, and it can&apos;t be undone.
        </p>
      </div>

      <div className="space-y-2">
        <H2>Deleting Some of It</H2>
        <p className="text-muted-foreground">
          You don&apos;t have to delete everything. Each of these deletes only what it says, straight
          away:
        </p>
        <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
          <li>A case: open it, tap Edit, then Delete Case.</li>
          <li>A case on display: open its details, tap On Display, then Take Down.</li>
          <li>Your Collector Tag: in Profile, tap your tag, then Remove Collector Tag.</li>
          <li>A heart, own or flame: tap it again to take it back.</li>
          <li>A Regular: on their shelf, tap Stop Being a Regular.</li>
        </ul>
      </div>

      <div className="space-y-2">
        <H2>What&apos;s Kept</H2>
        <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
          <li>
            Your Apple Account. It belongs to Apple, and Disc Collection only uses it to sign in.
          </li>
          <li>
            A backup your phone made earlier, through Android backup or iCloud, until it&apos;s
            replaced or you delete it in your phone&apos;s settings.
          </li>
          <li>Emails you&apos;ve sent me, until you ask me to delete them.</li>
        </ul>
      </div>

      <div className="space-y-2">
        <H2>Without the App</H2>
        <p className="text-muted-foreground">
          Deleting the app deletes your collection from that phone. To have your Gallery posts,
          reactions and Collector Tag removed after that, email <Email /> with your Collector Tag
          or collector number, and I&apos;ll remove them.
        </p>
        <p className="text-muted-foreground">
          More about what the app keeps is in the{" "}
          <Link href="/disc-collection/privacy" className="text-primary hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
