import {
  Html, Head, Preview, Body, Container, Img, Section,
  Text, Hr, Link
} from "@react-email/components";

const brand = {
  text: "#0f172a",
  sub: "#475569",
  border: "#e2e8f0",
};

export default function WaitlistWelcome({ email, id }: { email: string; id?: number }) {
  const unsubscribeUrl = id 
    ? `https://allerlens.app/api/unsubscribe?id=${id}&email=${encodeURIComponent(email)}`
    : `https://allerlens.app/unsubscribe?e=${encodeURIComponent(email)}`;

  return (
    <Html>
      <Head />
      <Preview>You're on the AllerLens waitlist.</Preview>
      <Body style={{ background: "#ffffff", fontFamily: "Inter, Arial, sans-serif", color: brand.text }}>
        <Container style={{ maxWidth: 560, margin: "0 auto", padding: "24px" }}>
          <Section style={{ textAlign: "center", marginTop: 4, marginBottom: 18 }}>
            <Img 
              src="https://allerlens.app/icon.png" 
              alt="AllerLens" 
              width="80" 
              height="103" 
              style={{ margin: "0 auto", display: "block" }} 
            />
          </Section>

          <Text style={{ fontSize: 20, fontWeight: 700, margin: "0 0 8px" }}>
            You're on the list
          </Text>

          <Text style={{ fontSize: 14, color: brand.sub, margin: "0 0 14px", lineHeight: 1.6 }}>
            Thanks for joining the waitlist with <strong>{email}</strong>. AllerLens is off the App Store for now. We'll
            email you if it comes back.
          </Text>

          <Text style={{ fontSize: 14, color: brand.sub, lineHeight: 1.6 }}>
            If you have a food allergy and want to tell us what goes wrong when you eat out, just reply.
          </Text>

          <Hr style={{ borderColor: brand.border, margin: "20px 0" }} />

          <Text style={{ fontSize: 11, color: brand.sub, lineHeight: 1.5 }}>
            You’re receiving this because you joined the waitlist at allerlens.app.
            Manage preferences or unsubscribe anytime:
            {" "}
            <Link href={unsubscribeUrl}>Unsubscribe</Link>.
          </Text>

          <Text style={{ fontSize: 11, color: brand.sub }}>
            © {new Date().getFullYear()} AllerLens. This is guidance, not medical advice.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

