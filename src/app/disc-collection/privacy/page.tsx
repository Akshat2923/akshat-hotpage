import { H1 } from "@/components/ui/H1";
import { H2 } from "@/components/ui/H2";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disc Collection — Privacy Policy",
  description: "Privacy Policy for the Disc Collection app.",
};

function Email() {
  return (
    <a href="mailto:akshatcanbuild@gmail.com" className="text-primary hover:underline">
      akshatcanbuild@gmail.com
    </a>
  );
}

export default function DiscCollectionPrivacyPage() {
  return (
    <section className="max-w-2xl space-y-8">
      <div className="space-y-1">
        <H1>Privacy Policy</H1>
        <p className="text-sm text-muted-foreground">
          Disc Collection — Last updated: December 14, 2026
        </p>
      </div>

      <p className="text-muted-foreground">
        Disc Collection turns photos of your games, movies and music into 3D cases and
        keeps a log of your collection. This policy explains what data the app
        uses, where it is stored, and what becomes public if you choose to
        display a case in the Gallery. The short version: your collection is
        stored on your device and in your own iCloud account. There are no
        accounts, ads, analytics or third-party SDKs. The only thing anyone else
        can see is a case you choose to put on display, with your score and
        review unless you turn that off, and what you paid for it unless you
        turn prices off, shown under a collector number, or a
        Collector Tag if you choose one. When you heart a case, give it a
        flame, or mark one as yours, other people using the app can see that you want or
        own it, under that same number or tag, never your real name. The same
        goes for becoming a Regular at someone&apos;s shelf: they can see that
        you did.
      </p>

      <div className="space-y-2">
        <H2>Who I Am</H2>
        <p className="text-muted-foreground">
          Disc Collection is an independently developed app. If you have any
          questions about this policy, you can reach me at: <Email />
        </p>
      </div>

      <div className="space-y-2">
        <H2>What Data Disc Collection Uses</H2>
        <p className="text-muted-foreground">
          Disc Collection uses what you create in the app: photos of your cases,
          titles, platforms and formats, release years, what you paid for a case
          and in which currency, scores out of 10, hours
          played, runtimes, directors, artists, whether you finished, watched
          or listened to something, written reviews and whether a displayed review contains
          spoilers, your wish list (the title and platform or format of cases
          you heart in the Gallery, and whether you have checked them off), the
          cases you mark as owned in the Gallery while they wait to be
          captured, the cases you&apos;ve given a flame, the collectors whose
          shelves you&apos;re a Regular at, and app settings such as sort order
          and whether your prices are displayed.
        </p>
        <p className="text-muted-foreground">
          This information is stored on your device using Apple&apos;s SwiftData
          framework. It is not collected on servers operated by the developer.
        </p>
      </div>

      <div className="space-y-2">
        <H2>Camera &amp; Photos</H2>
        <p className="text-muted-foreground">
          Disc Collection uses the camera, with your permission, to photograph
          your cases, either with Apple&apos;s document scanner (the same one
          used in the Notes and Files apps) or the standard camera. You can also
          pick an existing photo using the system photo picker, which gives the
          app only the photo you choose, not your library.
        </p>
        <p className="text-muted-foreground">
          Photos are cropped and flattened to the shape of the case on your
          device. They are saved as part of your collection and are not uploaded
          anywhere unless you display that case in the Gallery.
        </p>
        <p className="text-muted-foreground">
          When you view a case or a shelf in augmented reality, the app uses
          the camera through Apple&apos;s ARKit to place it in your room. The
          camera feed is processed on your device and is not saved or sent
          anywhere.
        </p>
      </div>

      <div className="space-y-2">
        <H2>On-Device Processing</H2>
        <p className="text-muted-foreground">
          To fill in a case&apos;s details for you, Disc Collection uses
          Apple&apos;s Vision framework to read the text printed on your photos,
          such as the title on the spine or the year in the copyright line. On
          devices with Apple Intelligence turned on, Apple&apos;s on-device
          language model also looks at that text to work out the title. This
          happens entirely on your device. Nothing is looked up in an online
          database, and the results are only suggestions you can edit.
        </p>
        <p className="text-muted-foreground">
          Before a photo is displayed in the Gallery, the app may check it with
          Apple&apos;s Sensitive Content Analysis framework, if you have turned on
          Sensitive Content Warning or Communication Safety on your device. This
          check also runs entirely on your device.
        </p>
      </div>

      <div className="space-y-2">
        <H2>Apple Music &amp; Theme Music</H2>
        <p className="text-muted-foreground">
          A case can play a theme song from Apple Music. To do this, the app
          asks your permission to use Apple Music, through Apple&apos;s MusicKit
          framework. With it, the app searches the Apple Music catalog for a
          case&apos;s theme, and plays a preview of it or, if you have an Apple
          Music subscription, the whole song. Searching sends Apple Music the
          case&apos;s title, and for music its artist, or what you type when you
          change its theme. Opening someone else&apos;s case in the Gallery does
          the same with its title when its owner hasn&apos;t chosen a theme.
        </p>
        <p className="text-muted-foreground">
          The app checks whether you have an Apple Music subscription, only to
          decide whether to play a preview or the whole song. It does not read
          your music library, your playlists or your listening history.
        </p>
        <p className="text-muted-foreground">
          The theme found or chosen for a case, meaning the song&apos;s Apple Music
          ID, its ISRC (a standard code for the recording), its title and its
          artist, or your choice of No Music, is saved with the case and syncs
          through your own iCloud like the rest of your collection.
        </p>
        <p className="text-muted-foreground">
          To make a case&apos;s background move with its music, the app analyzes
          the preview&apos;s audio on your device, in memory. That audio and what
          is worked out from it are never stored or sent anywhere.
        </p>
        <p className="text-muted-foreground">
          When a whole song plays, its title, artist and artwork appear on your
          Lock Screen and in Control Center through Apple&apos;s Now Playing, as
          with any music app.
        </p>
      </div>

      <div className="space-y-2">
        <H2>iCloud &amp; Sync</H2>
        <p className="text-muted-foreground">
          Disc Collection uses Apple&apos;s CloudKit to sync your collection
          and your wish list between your own Apple devices through your private iCloud account,
          when iCloud is available. Your private iCloud data is accessible only
          to you, and the developer has no access to it.
        </p>
        <p className="text-muted-foreground">
          The collectors you block, the Gallery posts you report, the
          shelves you&apos;re a Regular at and your Display Prices setting are kept in
          iCloud&apos;s key-value storage, so they apply on all your devices.
          These are also private to your iCloud account.
        </p>
      </div>

      <div className="space-y-2">
        <H2>The Gallery</H2>
        <p className="text-muted-foreground">
          The Gallery is optional. Nothing from your collection appears in it
          unless you choose Display in Gallery for a specific case.
        </p>
        <p className="text-muted-foreground">
          When you display a case, the following is published to the Gallery,
          which is stored in CloudKit&apos;s public database and can be seen by
          anyone using the app: the case&apos;s photos (at a reduced
          resolution), rendered pictures of the 3D case and of its spine, its title, kind,
          platform or format, release year, hours played or runtime, director
          or artist, whether it is finished, watched or listened to, and its
          number in your collection.
        </p>
        <p className="text-muted-foreground">
          If you choose an animation for a case, such as a twirl or the case
          opening, a short silent video of the 3D case is made on your device
          and published with it, along with a still picture from its first
          frame. It shows nothing beyond the case&apos;s own photos.
        </p>
        <p className="text-muted-foreground">
          If you have chosen a theme for a case, its Apple Music ID, ISRC, title
          and artist, or your choice of No Music, are published with the case,
          so others can hear its theme in the Gallery.
        </p>
        <p className="text-muted-foreground">
          If you have added what you paid for a case, that price and its
          currency are published with the case while Display Prices is on in
          your profile, and others see them in its info and added up as Total
          Paid on your shelf. Display Prices is on by default. Changing a
          displayed case&apos;s price updates its post. Turning Display Prices
          off removes the price from every case you have displayed, and no
          price is published while it&apos;s off.
        </p>
        <p className="text-muted-foreground">
          Your review, meaning your score and anything you have written, is
          published with the case unless you turn off Display Review when you
          display it. You can also mark a review as containing spoilers, which
          hides its words until someone taps to show them. Before a review is
          published, the app checks it on your device against a list of blocked
          words and, on devices with Apple Intelligence turned on, with
          Apple&apos;s on-device language model, to hold back harassment, hate,
          sexual content, self-harm and selling. Your review isn&apos;t sent
          anywhere for this check. A published review can&apos;t include links,
          email addresses, phone numbers or @handles. A post shows the case as it was when you displayed it:
          later changes, including to your review, reach it when you choose
          Update Display.
        </p>
        <p className="text-muted-foreground">
          No name, email address or other contact information is published. Like every CloudKit
          record, a post carries an opaque identifier for the iCloud account
          that created it. This identifier does not reveal who you are. The app
          uses it to show a number such as &ldquo;Collector #4821&rdquo; so the
          same poster appears the same way across their posts, and to let
          others block a poster.
        </p>
        <p className="text-muted-foreground">
          If you have chosen a Collector Tag, your posts show it in place of
          your collector number (see Collector Tags below).
        </p>
        <p className="text-muted-foreground">
          Every displayed case also appears in Stacks, a shelf of everything on
          display filed A to Z by title. For that, a post also carries its title
          in the form it&apos;s filed under, such as &ldquo;DARK KNIGHT,
          THE&rdquo;, and the letter it&apos;s filed by. Nothing in Stacks is
          beyond what a post already shows.
        </p>
        <p className="text-muted-foreground">
          Search looks through the Gallery by title, and finds collectors by
          the start of their Collector Tag. Collector numbers are never
          searched, so only collectors with a tag can be found this way. The
          words you type are sent to CloudKit to find matching posts and tags,
          the same way browsing the Gallery asks it for posts. The app keeps recent searches in memory for a
          couple of minutes and never saves them, and the developer does not
          receive them. Your own collection is searched on your device.
        </p>
        <p className="text-muted-foreground">
          Displaying a case requires being signed in to iCloud. Browsing and
          searching the Gallery do not. Hearting a case works without iCloud, but then it
          only adds the case to your wish list on that device, and its poster
          is not told.
        </p>
        <p className="text-muted-foreground">
          Because Gallery posts are public, the developer can see them, and may
          remove any post that is reported or that breaks the rules of the App
          Store. The developer may also add or update a post&apos;s spine
          picture and A to Z filing, made from that post&apos;s own photos and
          title, so that posts made with older versions of the app appear in
          Stacks. Nothing else about a post is changed.
        </p>
      </div>

      <div className="space-y-2">
        <H2>Collector Tags</H2>
        <p className="text-muted-foreground">
          A Collector Tag is an optional name you choose in your profile, such as
          &ldquo;#retro_rhea&rdquo;. Without one, you appear as your collector
          number. A tag is public: anyone using the app sees it in place of your
          collector number on the cases you display, in reactions, and on your
          shelf. Please don&apos;t use your real name or anything that
          identifies you.
        </p>
        <p className="text-muted-foreground">
          Choosing a tag stores two records in CloudKit&apos;s public database:
          one named for your account, holding your tag, when you last chose one
          and whether you have used your free change; and one named for the tag
          itself, which reserves it for you and holds the opaque identifier of
          your iCloud account. Like every CloudKit record, both also carry that
          identifier. Neither contains an email address or other contact
          information.
        </p>
        <p className="text-muted-foreground">
          Before a tag is saved, the app checks it on your device against its
          rules and a list of blocked words. Tags can be reported, and the
          developer may reset any tag that is reported or that breaks the rules
          of the App Store. Removing your tag frees it for anyone to choose.
        </p>
      </div>

      <div className="space-y-2">
        <H2>Hearts, Flames, Owning &amp; Your Wish List</H2>
        <p className="text-muted-foreground">
          When you heart a case in the Gallery, its title and platform or format
          are added to your wish list. When you mark a case as one you own, or
          check it off your wish list, it waits in your collection to be
          captured. When you give a case a flame, its title and platform or
          format are kept in your Reactions, in your profile. All of these are
          private to your iCloud account.
        </p>
        <p className="text-muted-foreground">
          If you are signed in to iCloud, the app also stores a small record in
          CloudKit&apos;s public database for each case you heart, give a flame
          or mark as owned. A heart or a flame lets the person who displayed
          the case be told about it. Each record contains a reference to the post, the opaque
          identifier of the account that posted it when known, whether it is
          still on, and, like every CloudKit record, the opaque identifier of
          your iCloud account. It contains no name, email address or other
          contact information.
        </p>
        <p className="text-muted-foreground">
          These records are public. Anyone using the app can see, in a
          case&apos;s reactions, which collectors want it, own it or gave it a
          flame, shown the
          same way as their posts: their Collector Tag, such as
          &ldquo;#retro_rhea&rdquo;, or otherwise their collector number, such
          as &ldquo;Collector #4821&rdquo;. The app never shows a real name, and
          never shows how many people want or own a case or gave it a flame.
          Marking a case as owned turns your heart for it off. Taking a heart,
          a flame or an own back turns its record off.
        </p>
      </div>

      <div className="space-y-2">
        <H2>Regulars</H2>
        <p className="text-muted-foreground">
          You can become a Regular at another collector&apos;s shelf, to see
          what they put on display. The collectors you&apos;re a Regular at are
          kept in your own iCloud, as described above.
        </p>
        <p className="text-muted-foreground">
          If you are signed in to iCloud, becoming a Regular also stores a small
          record in CloudKit&apos;s public database, so the collector can see
          you in their Regulars, be told they have a new Regular, and become a
          Regular back. The record contains the opaque identifier of the
          collector, whether it is still on, and, like every CloudKit record,
          the opaque identifier of your iCloud account. It contains no name,
          email address or other contact information.
        </p>
        <p className="text-muted-foreground">
          A collector sees their Regulars by Collector Tag or collector number,
          never a real name, and the app never shows how many Regulars anyone
          has. Stopping being a Regular turns the record off. Blocking a
          collector also stops you being a Regular at their shelf.
        </p>
      </div>

      <div className="space-y-2">
        <H2>Notifications</H2>
        <p className="text-muted-foreground">
          The first time you display a case, the app asks permission to send
          notifications. With it, you are told when someone hearts one of your
          cases or gives it a flame, and when you have a new Regular. A notification never says
          who, and never says how many.
        </p>
        <p className="text-muted-foreground">
          To do this, the app saves CloudKit subscriptions for your iCloud
          account, and Apple delivers the notifications through the Apple Push
          Notification service. No server operated by the developer is
          involved. You can turn notifications off at any time in your
          device&apos;s Settings.
        </p>
      </div>

      <div className="space-y-2">
        <H2>Sharing</H2>
        <p className="text-muted-foreground">
          Share cards and animations are made on your device and handed to the
          system share sheet. They go only where you choose to send them, and
          nothing passes through the developer.
        </p>
      </div>

      <div className="space-y-2">
        <H2>Reporting</H2>
        <p className="text-muted-foreground">
          When you report a post, the app stores a report containing a reference
          to that post and the reason you chose, which can be the poster&apos;s
          Collector Tag or their review. Reports are readable only by
          the developer and are used solely to review content. If you are not
          signed in to iCloud, the app instead opens an email to the developer
          with the same information, which you can choose to send.
        </p>
      </div>

      <div className="space-y-2">
        <H2>Artwork &amp; Trademarks</H2>
        <p className="text-muted-foreground">
          Every case in the app shows photos taken by the person who owns that
          copy. The artwork in those photos belongs to its copyright holders.
          Disc Collection does not provide cover art for cases. Album artwork
          shown with a theme comes from Apple Music.
        </p>
        <p className="text-muted-foreground">
          Disc Collection is not affiliated with or endorsed by any game
          publisher, film studio, record label or platform maker. PlayStation, Xbox, Wii,
          GameCube, Nintendo Switch, Nintendo DS, Nintendo 3DS, Blu-ray, DVD and other names are trademarks of their owners,
          used only to identify what a case is.
        </p>
        <p className="text-muted-foreground">
          If you believe a case displayed in the Gallery infringes your rights,
          contact me at <Email /> and I will review and remove it.
        </p>
      </div>

      <div className="space-y-2">
        <H2>Third-Party Services</H2>
        <p className="text-muted-foreground">
          Disc Collection does not use third-party analytics, advertising,
          tracking SDKs, crash reporting services or data brokers.
        </p>
        <p className="text-muted-foreground">
          It uses Apple&apos;s first-party services and frameworks, including
          SwiftData, CloudKit, VisionKit, Vision, ARKit, AVFoundation, Sensitive Content Analysis,
          MusicKit and Apple Music, and the Apple Push Notification service.
          These are governed by Apple&apos;s own privacy policies and security
          practices.
        </p>
      </div>

      <div className="space-y-2">
        <H2>Data Sharing</H2>
        <p className="text-muted-foreground">
          I do not sell, rent, trade, or share your data with anyone. Outside of
          cases you choose to display in the Gallery, the developer has no
          access to your collection.
        </p>
        <p className="text-muted-foreground">
          Disc Collection does not use your data for advertising, tracking, or
          profiling.
        </p>
      </div>

      <div className="space-y-2">
        <H2>Data Retention and Deletion</H2>
        <p className="text-muted-foreground">
          You can delete any case from within the app. You can take a case down
          from the Gallery at any time, which deletes its post.
        </p>
        <p className="text-muted-foreground">
          Your Data, in your profile, includes Delete All Data, which deletes
          your collection and wish list from all your devices, takes down every
          case you have displayed in the Gallery, deletes the heart, flame, own
          and Regular records you created, deletes your Collector Tag records and
          frees your tag, removes your notification subscriptions, and clears
          your Regulars, blocked and hidden lists.
        </p>
        <p className="text-muted-foreground">
          Deleting the app removes its data from that device. Data synced
          through iCloud can also be managed in your device&apos;s iCloud
          settings. To take down Gallery posts and free your Collector Tag, use
          Take Down, Remove Collector Tag or Delete All Data before deleting the
          app, or contact me and I will remove them.
        </p>
      </div>

      <div className="space-y-2">
        <H2>Children&apos;s Privacy</H2>
        <p className="text-muted-foreground">
          Disc Collection does not knowingly collect personal information from
          anyone, including children under 13. Gallery posts contain no real
          names or contact details, and reviews can&apos;t include links, email
          addresses or phone numbers. A Collector Tag is a name you choose, and
          shouldn&apos;t be your real one.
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
          Questions about this privacy policy, or a post you want taken down?
          Reach me at: <Email />
        </p>
      </div>
    </section>
  );
}
