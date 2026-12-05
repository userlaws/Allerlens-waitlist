import { Html, Head, Preview, Body, Container, Img, Section, Text, Button, Hr, Link } from "@react-email/components"

// One email to confirmed waitlist signups, sent once by scripts/send-launch-email.tsx.
// Colours follow DESIGN.md: warm paper page, white card, ink text, ink button.
const c = {
  paper: "#f3f1ec",
  surface: "#ffffff",
  ink: "#16242a",
  ink2: "#566869",
  line: "#dad6cd",
}

export const APP_STORE_URL = "https://apps.apple.com/app/id6802429618"
export const SUBJECT = "AllerLens is out on the App Store"

const p = { fontSize: 16, lineHeight: "1.6", color: c.ink, margin: "0 0 14px" }

export default function LaunchAnnouncement({ email, id }: { email: string; id: number }) {
  const unsubscribeUrl = `https://www.allerlens.app/api/unsubscribe?id=${id}&email=${encodeURIComponent(email)}`

  return (
    <Html lang="en">
      <Head />
      <Preview>The app you signed up for is out. It's free on iPhone and you don't need an account.</Preview>
      <Body style={{ background: c.paper, margin: 0, padding: "24px 0", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" }}>
        <Container style={{ maxWidth: 560, margin: "0 auto", background: c.surface, border: `1px solid ${c.line}`, borderRadius: 14, padding: "32px 28px" }}>
          <Img src="https://www.allerlens.app/icon.png" alt="AllerLens" width="56" height="56" style={{ borderRadius: 12, marginBottom: 20 }} />

          <Text style={p}>Hi,</Text>
          <Text style={p}>
            You signed up for the AllerLens waitlist, and the iPhone app is now on the App Store. It's free and you don't need an account.
          </Text>
          <Text style={p}>
            You choose your allergens once. At the restaurant, take a photo of the menu, or open it from the QR code on the table or a link. AllerLens translates the menu if it needs to and marks each dish Safe, Caution, Avoid or Ask staff. Tap a dish to see why.
          </Text>
          <Text style={p}>
            The app works in 10 languages, among them Spanish, French, Chinese, Korean and Arabic. On English and Spanish menus, "Show staff my allergies" puts your question on screen in the menu's language, so you can hand your phone to the server.
          </Text>
          <Text style={p}>
            If you're traveling somewhere Spanish is spoken, there's also a free{" "}
            <Link href="https://www.allerlens.app/allergy-cards/spanish" style={{ color: c.ink, textDecoration: "underline" }}>
              Spanish allergy card
            </Link>{" "}
            on our site that you can print or keep on your phone.
          </Text>

          <Section style={{ margin: "26px 0" }}>
            <Button
              href={APP_STORE_URL}
              style={{ background: c.ink, color: c.paper, padding: "14px 22px", borderRadius: 14, fontSize: 16, fontWeight: 600, textDecoration: "none", display: "inline-block" }}
            >
              Get AllerLens on the App Store
            </Button>
          </Section>

          <Text style={p}>
            If you try it, I'd like to hear how it went. Just reply to this email. A result that looked wrong is the most useful thing you can send me, and there's also a "Report a problem with this result" button on every dish.
          </Text>
          <Text style={{ ...p, margin: "0 0 4px" }}>Thanks for signing up early,</Text>
          <Text style={{ ...p, margin: 0 }}>Imanol, AllerLens</Text>

          <Hr style={{ borderColor: c.line, margin: "28px 0 18px" }} />

          <Text style={{ fontSize: 13, lineHeight: "1.5", color: c.ink2, margin: "0 0 10px" }}>
            AllerLens is guidance, not medical advice. Always confirm ingredients with restaurant staff.
          </Text>
          <Text style={{ fontSize: 13, lineHeight: "1.5", color: c.ink2, margin: 0 }}>
            You're getting this because you confirmed your email on the AllerLens waitlist at allerlens.app. This is the only launch email we're sending.{" "}
            <Link href={unsubscribeUrl} style={{ color: c.ink2, textDecoration: "underline" }}>
              Unsubscribe
            </Link>
          </Text>
        </Container>
      </Body>
    </Html>
  )
}
