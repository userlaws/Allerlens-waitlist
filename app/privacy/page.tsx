import type { Metadata } from "next"
import { DocPage } from "@/components/doc-page"

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/privacy" },
  description:
    "AllerLens privacy policy: your data lives on your device. No accounts, no sign-in, and menu photos are processed for your scan and never stored.",
}

// Mirrors docs/privacy-policy.html (December 31, 2026). Update both together.
export default function PrivacyPage() {
  return (
    <DocPage title="Privacy Policy" meta="Last updated: December 31, 2026">
      <p>
        AllerLens (&quot;we&quot;, &quot;our&quot;, or &quot;the app&quot;) is a menu-scanning app that helps you
        identify allergens and translate menu items. This policy describes what data the app handles, how it is used,
        and your choices.
      </p>
      <p>
        <strong>The short version:</strong> your data lives on your device. AllerLens has no accounts, no sign-in, and
        no cloud sync. Menu photos, PDF menus and the text of menu pages you choose to read are sent to our server only to
        process your scan and are never stored.
      </p>

      <h2>Data stored on your device</h2>
      <ul>
        <li>
          <strong>Allergy and diet preferences.</strong> Your selected allergens and settings (e.g. preferred
          translation language) are stored only on your device.
        </li>
        <li>
          <strong>Scan history.</strong> Menus you scan, detected dishes, and any items you save are stored only on
          your device.
        </li>
        <li>
          <strong>Location (optional).</strong> With your permission, the app uses your device&apos;s location to find
          the city, postal code and country, so it can group your scans by place and tell apart restaurants with the
          same name. To do this, your phone asks Apple&apos;s location service for the city and postal code. Nothing
          location-based is sent to AllerLens servers or to the AI providers. We do not track your location
          continuously.
        </li>
      </ul>
      <p>
        You can remove all of this at any time from <strong>Profile → Clear scans and settings</strong>. Deleting the
        app also deletes it.
      </p>

      <h2>Menu photos, files and links</h2>
      <p>
        When you scan a menu, the photo is sent over an encrypted connection (HTTPS) to our server. To translate the
        menu and detect potential allergens, our server passes the photo or its text to two AI providers: Anthropic
        (Claude) and Google Cloud Vision. The image is used only to process that scan. Your allergen profile is never
        sent to our server. Allergen matching happens entirely on your device.{" "}
        <strong>We do not store your menu photos or scan results on our servers.</strong> The results are returned to
        your device and the server-side data is discarded.
      </p>
      <p>
        You can also read a menu from a file or from a link. A PDF you choose is sent to our server in the same way as
        a photo, and is read by Anthropic only. When you open a menu link (typed, pasted, or found in a QR code by the
        AllerLens camera), the page opens inside AllerLens directly from the restaurant&apos;s website, as it would in
        a browser. Only when you tap <strong>Read this menu</strong> is the visible text of that page, or the PDF or
        menu pictures it shows, sent to our server to be read. Page text is read by Anthropic only; pictures are read
        the same way as photos. The link itself is not sent to us. As with photos, nothing is stored on our servers.
      </p>

      <h2>Website waitlist</h2>
      <p>
        If you join the waitlist on allerlens.app, we store your email address and use it only to email you about
        AllerLens. The list is kept in a database hosted by Neon and the emails are sent through Resend. You can leave
        with the unsubscribe link in the welcome email, or by writing to us.
      </p>

      <h2>Reports you send</h2>
      <p>
        If you tap <strong>Report a problem with this result</strong> on a dish, the app sends us a short report so we
        can fix mistakes: the dish name, the tag the app showed for it, the reason you picked, and the app version. The
        report does not include your allergen profile, your photo, your location, or anything that identifies you. The
        tag reflects how the dish compared with your profile, but not which allergens you chose. We store these reports
        on our server.
      </p>

      <h2>What we don&apos;t do</h2>
      <ul>
        <li>
          We do <strong>not</strong> require or offer accounts. There is nothing to sign in to.
        </li>
        <li>
          We do <strong>not</strong> sell your personal data.
        </li>
        <li>
          We do <strong>not</strong> use your data for advertising or share it with third parties for their marketing.
        </li>
        <li>
          We do <strong>not</strong> store your photos, menu files, scans, or allergen profile on our servers.
        </li>
      </ul>

      <h2>Your choices</h2>
      <ul>
        <li>
          <strong>Location.</strong> You can deny or revoke location permission in your device settings. The app still
          works; location-based grouping will be limited.
        </li>
        <li>
          <strong>Camera and photos.</strong> The app uses the camera to scan menus and to find menu links in QR codes,
          and the photo library and files only when you choose an image or a PDF. You can revoke these permissions in device settings.
        </li>
        <li>
          <strong>Delete your data.</strong> Use <strong>Profile → Clear scans and settings</strong>, or delete the app.
          Because we don&apos;t store your personal data in the cloud, this removes everything. Reports sent with
          &ldquo;Report a problem with this result&rdquo; are anonymous, so we cannot link them back to you.
        </li>
      </ul>

      <h2>Important note about allergen detection</h2>
      <p>
        AllerLens uses AI to detect potential allergens and may make mistakes or miss ingredients. Results are
        informational and are not medical advice. Always confirm ingredients and preparation with restaurant staff
        before eating, especially if you have a severe allergy.
      </p>

      <h2>Data security</h2>
      <p>
        Data sent to our server for scan processing travels over encrypted connections (HTTPS). Data on your device is
        protected by your device&apos;s security. You are responsible for keeping your device secure.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this policy from time to time. For example, if a future version adds optional accounts or sync,
        this policy will be updated before those features launch. We will post the updated policy at this URL and,
        where required by law, notify you of material changes.
      </p>

      <h2>Contact</h2>
      <p>
        If you have questions about this privacy policy or your data, contact us at{" "}
        <a href="mailto:allerlens.app@gmail.com" className="text-link">
          allerlens.app@gmail.com
        </a>
        .
      </p>
    </DocPage>
  )
}
