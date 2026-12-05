import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AppStoreLink } from "@/components/app-store-link"
import { BUILT_LANGUAGES } from "@/lib/allergy-cards"

export const metadata: Metadata = {
  title: "Free allergy cards for restaurants abroad",
  description:
    "Free allergy cards to show restaurant staff when you eat out in another language. Choose your allergens, then print the card or show it on your phone.",
  alternates: { canonical: "/allergy-cards" },
}

export default function AllergyCardsIndex() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-[48rem] px-5 pb-24 pt-14 md:px-8 md:pt-20">
        <h1 className="display text-[40px] text-ink md:text-[56px]">Allergy cards</h1>
        <p className="mt-4 text-[18px] leading-relaxed text-ink-2">
          When the menu is in another language, a card says what you can't eat and asks whether a dish contains it.
          Pick a language, choose your allergens, then print the card or show it on your phone. They're free.
        </p>

        <ul className="mt-10 border-t border-line">
          {BUILT_LANGUAGES.map((l) => (
            <li key={l.slug} className="border-b border-line">
              <Link
                href={`/allergy-cards/${l.slug}`}
                className="flex min-h-16 items-center justify-between gap-4 py-4 text-ink hover:text-ink-2"
              >
                <span>
                  <span className="heading text-[24px]">{l.name}</span>
                  <span className="ml-3 text-[16px] text-ink-2" lang={l.code}>
                    {l.nativeName}
                  </span>
                  {!l.reviewed && <span className="ml-3 text-[14px] text-avoid">draft</span>}
                </span>
                <span aria-hidden className="text-ink-2">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[16px] leading-relaxed text-ink-2">
          Each card goes up once a native speaker has read it, because a stranger has to act on it. More languages are
          on the way.
        </p>

        <section className="mt-16 rounded-[14px] bg-stage p-6 md:p-8">
          <h2 className="heading text-[26px] text-ink">For the menu itself</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink">
            AllerLens reads a photo of the menu, translates each dish and marks it Safe, Caution, Avoid or Ask staff
            for the allergens you chose. It's free on iPhone.
          </p>
          <AppStoreLink className="mt-6" label="Get AllerLens for iPhone" />
        </section>
      </main>
      <Footer />
    </>
  )
}
