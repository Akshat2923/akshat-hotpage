import { H1 } from "@/components/ui/H1";
import { H2 } from "@/components/ui/H2";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pop-Up Scrapbook — Privacy Policy",
  description: "Privacy Policy for the Pop-Up Scrapbook app.",
};

export default function ScrapbookPrivacyPage() {
  return (
    <section className="max-w-2xl space-y-8">
      <div className="space-y-1">
        <H1>Privacy Policy</H1>
        <p className="text-sm text-muted-foreground">
          Pop-Up Scrapbook — Last updated: December 26, 2026
        </p>
      </div>

      <p className="text-muted-foreground">
        Pop-Up Scrapbook turns your photos into pop-up books. The short version:{" "}
        <strong>
          I don&apos;t collect anything. Your books stay on your devices and in
          your own iCloud, and I can&apos;t see them.
        </strong>
      </p>

      <div className="space-y-2">
        <H2>Who I Am</H2>
        <p className="text-muted-foreground">
          Pop-Up Scrapbook, called Scrapbook on your device, is an independently
          developed app. If you have any questions
          about this policy, you can reach me at:{" "}
          <a
            href="mailto:akshatcanbuild@gmail.com"
            className="text-primary hover:underline"
          >
            akshatcanbuild@gmail.com
          </a>
        </p>
      </div>

      <div className="space-y-2">
        <H2>Your Photos</H2>
        <p className="text-muted-foreground">
          You choose photos with Apple&apos;s photo picker, so Pop-Up Scrapbook only
          gets the ones you pick and never sees the rest of your library. You
          can also send it photos from another app&apos;s share sheet. Those
          wait in a folder on your device until you next open Pop-Up Scrapbook, and are
          removed from it once they&apos;re in a book.
        </p>
        <p className="text-muted-foreground">
          Finding and cutting out what&apos;s in a photo happens on your device,
          with Apple&apos;s Vision framework. What goes into your book is a
          copy. Your original photos aren&apos;t changed.
        </p>
      </div>

      <div className="space-y-2">
        <H2>Your Books &amp; iCloud</H2>
        <p className="text-muted-foreground">
          Your books are saved on your device: their titles and designs, the
          photos in them, and anything you draw or write. If you&apos;re signed
          in to iCloud, they also sync to your other devices through your own
          private iCloud database, using Apple&apos;s CloudKit. That&apos;s part
          of your iCloud account and covered by Apple&apos;s privacy policy. I
          have no access to it, and Pop-Up Scrapbook has no server or account of its
          own.
        </p>
      </div>

      <div className="space-y-2">
        <H2>Motion Sensors</H2>
        <p className="text-muted-foreground">
          Pop-Up Scrapbook reads how your device is tilted, and on iPhone Duo how far
          it&apos;s folded. That moves the light on a cover, tips your books
          over when you turn on gravity, and opens a book as you open your
          phone. These readings are used as they happen. They aren&apos;t saved
          or sent anywhere.
        </p>
      </div>

      <div className="space-y-2">
        <H2>No Tracking</H2>
        <p className="text-muted-foreground">
          Pop-Up Scrapbook has no ads, no analytics and no third-party code. I
          don&apos;t sell or share your data, because I don&apos;t have it. If
          you&apos;ve chosen in your device&apos;s settings to share analytics
          with app developers, Apple may send me crash reports and usage
          statistics that don&apos;t identify you.
        </p>
      </div>

      <div className="space-y-2">
        <H2>Deleting Your Data</H2>
        <p className="text-muted-foreground">
          Deleting a book deletes everything in it. If it syncs with iCloud,
          it&apos;s deleted there and from your other devices too, the next time
          each one syncs. This can&apos;t be undone.
        </p>
        <p className="text-muted-foreground">
          Deleting the app removes your books from that device. Any that synced
          stay in your iCloud, and come back if you install Pop-Up Scrapbook again. To
          remove those too, delete Scrapbook&apos;s data from your iCloud storage
          in the Settings app. If you don&apos;t use iCloud, your books are only
          on your device, and deleting the app deletes them for good.
        </p>
      </div>

      <div className="space-y-2">
        <H2>Children&apos;s Privacy</H2>
        <p className="text-muted-foreground">
          Pop-Up Scrapbook doesn&apos;t collect data from anyone, including children
          under 13.
        </p>
      </div>

      <div className="space-y-2">
        <H2>Changes to This Policy</H2>
        <p className="text-muted-foreground">
          If I change this policy, I&apos;ll update the date at the top. The
          latest version will always be at this URL.
        </p>
      </div>
    </section>
  );
}
