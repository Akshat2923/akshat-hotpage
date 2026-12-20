import { H1 } from "@/components/ui/H1";
import { H2 } from "@/components/ui/H2";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disc Collection for Android — Privacy Policy",
  description: "Privacy Policy for the Disc Collection app on Android.",
};

function Email() {
  return (
    <a href="mailto:akshatcanbuild@gmail.com" className="text-primary hover:underline">
      akshatcanbuild@gmail.com
    </a>
  );
}

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className="text-primary hover:underline">
      {children}
    </a>
  );
}

export default function DiscCollectionAndroidPrivacyPage() {
  return (
    <section className="max-w-2xl space-y-8">
      <div className="space-y-1">
        <H1>Privacy Policy</H1>
        <p className="text-sm text-muted-foreground">
          Disc Collection for Android — Last updated: December 19, 2026
        </p>
      </div>

      <p className="text-muted-foreground">
        Disc Collection turns photos of your games, movies and music into 3D
        cases and keeps a log of your collection. This policy covers the Android
        app. The short version: your collection stays on your phone, and in your
        own Android backup if you have it turned on. There are no accounts, ads
        or purchases, and no server run by the developer. Two things do leave
        your phone: what is needed to find theme music, which goes to Apple, and
        usage and diagnostic information about Google&apos;s ML Kit, which goes
        to Google.
      </p>

      <div className="space-y-2">
        <H2>Who I Am</H2>
        <p className="text-muted-foreground">
          Disc Collection is developed by Akshat Saladi, an independent
          developer. If you have any questions about this policy, you can reach
          me at: <Email />
        </p>
      </div>

      <div className="space-y-2">
        <H2>What Data Disc Collection Uses</H2>
        <p className="text-muted-foreground">
          Disc Collection uses what you create in the app: photos of your cases,
          titles, platforms and formats, release years, what you paid for a case
          and in which currency, scores out of 10, hours played, runtimes,
          directors, artists, whether you finished, watched or listened to
          something, written reviews, theme songs, and app settings such as sort
          order.
        </p>
        <p className="text-muted-foreground">
          This information is stored on your phone, in the app&apos;s private
          storage. It is not collected on servers operated by the developer, and
          the developer has no access to it.
        </p>
      </div>

      <div className="space-y-2">
        <H2>Camera &amp; Photos</H2>
        <p className="text-muted-foreground">
          You can photograph your cases with Google&apos;s document scanner or
          your phone&apos;s camera app, or pick existing photos with
          Android&apos;s photo picker. The app receives only the photos you take
          or choose, not your photo library, and it does not ask for camera or
          storage permissions.
        </p>
        <p className="text-muted-foreground">
          Photos are cropped and flattened to the shape of the case on your
          phone and saved as part of your collection. The developer never
          receives them.
        </p>
      </div>

      <div className="space-y-2">
        <H2>Reading Text &amp; Google ML Kit</H2>
        <p className="text-muted-foreground">
          To fill in a case&apos;s details for you, the app reads the text
          printed on your photos with Google&apos;s ML Kit text recognition. The
          scanner is also part of ML Kit. Both run through Google Play services,
          which downloads them to your phone. Your photos, the text read from
          them and the results are processed on your phone and are not sent to
          Google&apos;s servers by ML Kit.
        </p>
        <p className="text-muted-foreground">
          ML Kit does send Google information about how it is performing and
          being used, such as device and app information, device or
          per-installation identifiers, performance measurements, configuration
          details such as image size and format, and error codes. Google uses
          it for diagnostics and usage analytics, and to maintain and improve
          ML Kit. It is encrypted in transit. ML Kit may also contact Google to
          get fixes and updated models. See{" "}
          <ExternalLink href="https://developers.google.com/ml-kit/android-data-disclosure">
            Google&apos;s ML Kit data disclosure
          </ExternalLink>{" "}
          and{" "}
          <ExternalLink href="https://policies.google.com/privacy">
            Google&apos;s Privacy Policy
          </ExternalLink>
          .
        </p>
      </div>

      <div className="space-y-2">
        <H2>Theme Music</H2>
        <p className="text-muted-foreground">
          A case can play a theme song. To find one, the app searches
          Apple&apos;s music catalog through the iTunes Search API. It sends
          Apple the case&apos;s title, for music also its artist, or what you
          type when you search for a different theme, along with your
          phone&apos;s country setting. This happens when you open a case that
          hasn&apos;t been looked up yet. Cover art and 30-second previews are
          loaded from Apple, which, like any website, can see your IP address.
        </p>
        <p className="text-muted-foreground">
          No account is needed, and no name or account identifier is sent. These
          requests are encrypted in transit and handled under{" "}
          <ExternalLink href="https://www.apple.com/legal/privacy/">
            Apple&apos;s Privacy Policy
          </ExternalLink>
          . You can turn Theme Music off in the app, which stops these requests.
          If you tap the Apple Music button, the song&apos;s page opens outside
          the app.
        </p>
      </div>

      <div className="space-y-2">
        <H2>Android Backup</H2>
        <p className="text-muted-foreground">
          If backup is turned on in your phone&apos;s settings, Android may copy
          the app&apos;s data, including photos, to your Google account, or move
          it to a new phone when you set one up. That backup is run by Android
          and Google, and the developer can&apos;t see it. Android backs up only
          a limited amount for each app, so a large collection may not be backed
          up.
        </p>
      </div>

      <div className="space-y-2">
        <H2>Data Sharing</H2>
        <p className="text-muted-foreground">
          I do not sell or rent your data, and it is not used for advertising or
          tracking. Apart from the Apple and Google services described above,
          nothing from your collection is sent anywhere by the app. If you email
          me, I receive your email address and what you write, and use them to
          reply.
        </p>
      </div>

      <div className="space-y-2">
        <H2>Data Retention and Deletion</H2>
        <p className="text-muted-foreground">
          Your collection is kept until you delete it. You can delete any case in
          the app, or use Delete All Data, in Your Data, to delete every case and
          its photos. Some settings and temporary images remain on your phone
          until you clear the app&apos;s storage or uninstall it.
        </p>
        <p className="text-muted-foreground">
          An Android backup made earlier can still hold what you deleted until
          Android replaces it. You can manage or delete backups in your
          phone&apos;s settings or your Google account. For an email you have
          sent me, ask me to delete it at <Email />
        </p>
      </div>

      <div className="space-y-2">
        <H2>Children&apos;s Privacy</H2>
        <p className="text-muted-foreground">
          Disc Collection is not directed to children under 13, and the developer
          does not knowingly collect personal information from them.
        </p>
      </div>

      <div className="space-y-2">
        <H2>Changes to This Policy</H2>
        <p className="text-muted-foreground">
          If I make changes to this privacy policy, I&apos;ll update the date at
          the top of this page. The latest version will always be available at
          this URL.
        </p>
      </div>

      <div className="space-y-2">
        <H2>Contact</H2>
        <p className="text-muted-foreground">
          Questions about this privacy policy? Reach me at: <Email />
        </p>
      </div>
    </section>
  );
}
