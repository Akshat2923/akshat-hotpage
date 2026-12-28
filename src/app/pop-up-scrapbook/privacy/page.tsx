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
          Pop-Up Scrapbook — Last updated: December 27, 2026
        </p>
      </div>

      <p className="text-muted-foreground">
        Pop-Up Scrapbook turns your photos into pop-up books. The short version:{" "}
        <strong>
          I don&apos;t collect anything. Your books stay on your devices and in
          iCloud. Only you, and anyone you invite to a book, can see it. I
          can&apos;t.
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
          You choose photos with Apple&apos;s photo picker, so Pop-Up Scrapbook
          only gets the ones you pick and never sees the rest of your library.
          You can also send it photos from another app&apos;s share sheet. Those
          wait in a folder on your device until you next open Pop-Up Scrapbook,
          and are removed from it once they&apos;re in a book.
        </p>
        <p className="text-muted-foreground">
          You can take photos with the camera, too, if you allow it. The
          camera is only used while you&apos;re taking one. The photo
          goes in your book, and is saved to your photo library as well if
          you allow that.
        </p>
        <p className="text-muted-foreground">
          Finding and cutting out what&apos;s in a photo happens on your device,
          with Apple&apos;s Vision framework. What goes into your book is a
          copy. Your original photos aren&apos;t changed, and they aren&apos;t
          shared when you share a book.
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
          have no access to it, and Pop-Up Scrapbook has no server or account of
          its own.
        </p>
      </div>

      <div className="space-y-2">
        <H2>Books You Share</H2>
        <p className="text-muted-foreground">
          A book is private until you invite someone to it. Sharing uses
          Apple&apos;s iCloud sharing, and only the people you invite can open
          the book.
        </p>
        <p className="text-muted-foreground">
          <strong>What they get.</strong>{" "}
          Everyone in a book can see everything in it: its title and cover, the
          photos, and what&apos;s drawn and written, including anything added
          later. They can add to it, change it, and take photos off. The
          invitation shows the book&apos;s title and cover. Your other books
          stay private.
        </p>
        <p className="text-muted-foreground">
          <strong>What you see about each other.</strong>{" "}
          The app shows the names of the people in a book, which come from
          iCloud. If iCloud doesn&apos;t give a name, it shows the email address
          or phone number they were invited with. While you have a shared book
          open, the others can see that you&apos;re in it, and which page
          you&apos;re drawing on. To do that, the app keeps a short note in the
          book&apos;s iCloud data, with a random ID for the device, and removes
          it afterwards.
        </p>
        <p className="text-muted-foreground">
          <strong>Where it&apos;s kept.</strong>{" "}
          A shared book is stored in the iCloud account of the person who made
          it, along with what everyone adds to it. Each person in it also has a
          copy on their own devices. I can&apos;t see any of it.
        </p>
        <p className="text-muted-foreground">
          <strong>Stopping.</strong>{" "}
          If you made the book, you can remove people or stop sharing it at any
          time. If you were invited, you can leave. What you added stays in the
          book. Anyone who&apos;s removed, or whose book stops being shared,
          keeps a copy of it as it was, so only invite people you&apos;re happy
          to share it with.
        </p>
      </div>

      <div className="space-y-2">
        <H2>The Widget</H2>
        <p className="text-muted-foreground">
          If you add the Pop-Up Scrapbook widget, it shows your books on
          your Home Screen, open to their photos if you choose, so
          anyone who can see your screen can see them. The app keeps
          small pictures of your books in a folder on your device for
          the widget, whether or not you&apos;ve added one. They
          aren&apos;t sent anywhere, and a book&apos;s pictures are
          removed after you delete it, the next time the app updates
          them.
        </p>
      </div>

      <div className="space-y-2">
        <H2>Notifications</H2>
        <p className="text-muted-foreground">
          If you allow them, notifications tell you when someone adds photos to
          a book you share, or draws in it. They&apos;re written on your device,
          from what has just synced. You can turn them off in the app&apos;s
          settings or in the Settings app.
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
          statistics that don&apos;t identify you. Apple also shows me technical
          logs of the app&apos;s requests to iCloud, such as errors. They
          don&apos;t include what&apos;s in your books.
        </p>
      </div>

      <div className="space-y-2">
        <H2>Deleting Your Data</H2>
        <p className="text-muted-foreground">
          Deleting a book deletes everything in it. If it syncs with iCloud,
          it&apos;s deleted there and from your other devices too, the next time
          each one syncs. This can&apos;t be undone. If you&apos;d shared it,
          the other people in it each keep a copy of their own, which I
          can&apos;t delete for you.
        </p>
        <p className="text-muted-foreground">
          If someone shared a book with you, you can leave it, with or without
          keeping a copy. The book stays with the person who made it, including
          what you added. To have something of yours taken out, remove it before
          you leave, or ask them.
        </p>
        <p className="text-muted-foreground">
          Deleting the app removes your books from that device. Any that synced
          stay in iCloud, and come back if you install Pop-Up Scrapbook again.
          To remove your own from iCloud too, delete Scrapbook&apos;s data from
          your iCloud storage in the Settings app. That also ends any sharing of
          them. If you don&apos;t use iCloud, your books are only on your
          device, and deleting the app deletes them for good.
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
