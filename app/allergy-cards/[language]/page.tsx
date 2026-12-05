import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AppStoreLink } from "@/components/app-store-link"
import { AllergyCardBuilder } from "@/components/allergy-card-builder"
import { ALLERGENS, BUILT_LANGUAGES, findLanguage } from "@/lib/allergy-cards"
import { SITE_URL } from "@/lib/site"

export const dynamicParams = false

export function generateStaticParams() {
  return BUILT_LANGUAGES.map((l) => ({ language: l.slug }))
}

type Props = { params: Promise<{ language: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = findLanguage((await params).language)
  if (!lang) return {}
  const title = `${lang.name} allergy card for restaurants`
  const description = `A free ${lang.name} allergy card to show restaurant staff in ${lang.where}. Choose your allergens, then print it or show it on your phone. Includes allergen words on ${lang.name} menus and dishes to ask about.`
  return {
    title,
    description,
    alternates: { canonical: `/allergy-cards/${lang.slug}` },
    openGraph: { title, description, url: `/allergy-cards/${lang.slug}` },
    // Drafts are for local review only and must never be indexed
    robots: lang.reviewed ? undefined : { index: false, follow: false },
  }
}

const allergenName = (k: string) => ALLERGENS.find((a) => a.key === k)!.en

export default async function AllergyCardPage({ params }: Props) {
  const lang = findLanguage((await params).language)
  if (!lang) notFound()

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Allergy cards", item: `${SITE_URL}/allergy-cards` },
      { "@type": "ListItem", position: 2, name: `${lang.name} allergy card`, item: `${SITE_URL}/allergy-cards/${lang.slug}` },
    ],
  }

  return (
    <>
      <Header />
      <main className="mx-auto max-w-[48rem] px-5 pb-24 pt-14 md:px-8 md:pt-20">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
        <p className="print:hidden">
          <Link href="/allergy-cards" className="text-[15px] text-ink-2 hover:text-ink">
            Allergy cards
          </Link>
        </p>
        <h1 className="display mt-3 text-[40px] text-ink md:text-[56px] print:hidden">{lang.name} allergy card</h1>
        <p className="mt-4 text-[18px] leading-relaxed text-ink-2 print:hidden">
          A free card that tells restaurant staff in {lang.where} what you're allergic to and asks whether a dish
          contains it. Choose your allergens, then print the card or show it on your phone.
        </p>

        {!lang.reviewed && (
          <p className="mt-6 rounded-[14px] border border-avoid px-4 py-3 text-[15px] text-ink print:hidden">
            Draft. A native {lang.name} speaker has not checked this card yet, so it is not on the live site.
          </p>
        )}

        <section className="mt-10">
          <AllergyCardBuilder slug={lang.slug} />
        </section>

        <section className="mt-16 print:hidden">
          <h2 className="heading text-[28px] text-ink">Allergen words on a {lang.name} menu</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink-2">
            Menus rarely say the allergen by name. These are the words that tend to give it away.
          </p>
          <table className="mt-6 w-full border-collapse text-left text-[16px]">
            <thead>
              <tr className="border-b border-ink">
                <th scope="col" className="py-2 pr-4 font-semibold text-ink">
                  On the menu
                </th>
                <th scope="col" className="py-2 pr-4 font-semibold text-ink">
                  Means
                </th>
                <th scope="col" className="py-2 font-semibold text-ink">
                  Allergen
                </th>
              </tr>
            </thead>
            <tbody>
              {lang.menuWords.map((w) => (
                <tr key={w.word} className="border-b border-line align-top">
                  <td className="py-3 pr-4 text-ink" lang={lang.code}>
                    {w.word}
                  </td>
                  <td className="py-3 pr-4 text-ink-2">{w.en}</td>
                  <td className="py-3 text-ink-2">{allergenName(w.allergen)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {lang.wordNotes && (
            <>
              <h3 className="mt-10 text-[18px] font-semibold text-ink">Words that change from country to country</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-[17px] leading-relaxed text-ink-2">
                {lang.wordNotes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </>
          )}
        </section>

        <section className="mt-16 print:hidden">
          <h2 className="heading text-[28px] text-ink">Dishes to ask about</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink-2">
            Recipes vary from one kitchen to the next, so treat these as reasons to ask, not as a list of what is safe.
          </p>
          <dl className="mt-6 border-t border-line">
            {lang.dishes.map((d) => (
              <div key={d.name} className="grid gap-1 border-b border-line py-4 md:grid-cols-[14rem_1fr] md:gap-6">
                <dt className="text-[17px] font-semibold text-ink">{d.name}</dt>
                <dd className="text-[17px] leading-relaxed text-ink-2">{d.note}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-16 print:hidden">
          <h2 className="heading text-[28px] text-ink">When you hand it over</h2>
          <ul className="mt-4 list-disc space-y-3 pl-5 text-[17px] leading-relaxed text-ink">
            <li>Show the card when you order, before anything goes to the kitchen.</li>
            <li>If the server isn't sure, ask them to take the card to the person cooking.</li>
            <li>Ask about the dish you want to order. A yes or no about one plate tells you more than a general promise.</li>
            <li>Carry a printed copy as well as the one on your phone, in case the battery runs out.</li>
          </ul>
        </section>

        <section className="mt-16 rounded-[14px] bg-stage p-6 md:p-8 print:hidden">
          <h2 className="heading text-[26px] text-ink">The menu itself</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink">
            The card covers the question. For the menu, AllerLens reads a photo of it, translates each dish and marks
            it Safe, Caution, Avoid or Ask staff for the allergens you chose.
            {lang.code === "es" &&
              " On Spanish menus, Show staff my allergies puts the same sentence as this card on your screen."}
          </p>
          <AppStoreLink className="mt-6" label="Get AllerLens for iPhone" />
        </section>

        <p className="mt-10 text-[14px] leading-relaxed text-ink-2 print:hidden">
          This card helps you ask. It is not medical advice, and only the restaurant can tell you what is in its food.
        </p>
      </main>
      <Footer />
    </>
  )
}
