"use client"

import { useState } from "react"
import {
  ALLERGENS,
  CARD_LANGUAGES,
  ENGLISH_CROSS_CONTACT,
  ENGLISH_THANKS,
  englishSentence,
  type AllergenKey,
} from "@/lib/allergy-cards"

// Pick allergens, see the card in the restaurant's language with English underneath, then print or copy it.
// Language data carries functions, so it is looked up here by slug rather than passed from the server page.
export function AllergyCardBuilder({ slug }: { slug: string }) {
  const lang = CARD_LANGUAGES.find((l) => l.slug === slug)!
  const [chosen, setChosen] = useState<AllergenKey[]>(["peanut"])
  const [strict, setStrict] = useState(true)
  const [copied, setCopied] = useState(false)

  // Keep the card in the order allergens are listed, not the order they were tapped
  const allergens = ALLERGENS.map((a) => a.key).filter((k) => chosen.includes(k))
  const toggle = (k: AllergenKey) => setChosen((c) => (c.includes(k) ? c.filter((x) => x !== k) : [...c, k]))

  const native = allergens.length
    ? [lang.sentence(allergens), strict ? lang.crossContact : "", lang.thanks].filter(Boolean).join(" ")
    : ""
  const english = allergens.length
    ? [englishSentence(allergens), strict ? ENGLISH_CROSS_CONTACT : "", ENGLISH_THANKS].filter(Boolean).join(" ")
    : ""

  const copy = async () => {
    await navigator.clipboard.writeText(`${lang.allergyWord}\n${native}\n\n(English) ${english}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div>
      <fieldset className="print:hidden">
        <legend className="text-[17px] font-semibold text-ink">What are you allergic to?</legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {ALLERGENS.map((a) => {
            const on = chosen.includes(a.key)
            return (
              <button
                key={a.key}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(a.key)}
                className={`min-h-11 rounded-[14px] border px-4 text-[16px] transition-colors duration-200 ${
                  on ? "border-ink bg-ink text-paper" : "border-line bg-surface text-ink hover:border-ink-2"
                }`}
              >
                {a.en}
              </button>
            )
          })}
        </div>
        <label className="mt-5 flex min-h-11 cursor-pointer items-center gap-3 text-[16px] text-ink">
          <input
            type="checkbox"
            checked={strict}
            onChange={(e) => setStrict(e.target.checked)}
            className="size-5 accent-[var(--ink)]"
          />
          Add a line about tiny amounts and shared pans and fryers
        </label>
      </fieldset>

      <div
        id="allergy-card"
        lang={lang.code}
        className="mt-8 rounded-[14px] border border-ink bg-surface p-6 md:p-8"
        aria-live="polite"
      >
        {allergens.length ? (
          <>
            <p className="text-[15px] font-semibold tracking-wide text-avoid">{lang.allergyWord}</p>
            <p className="heading mt-2 text-[30px] text-ink md:text-[38px]">
              {allergens.map((k) => lang.label[k]).join(" · ")}
            </p>
            <p className="mt-5 text-[20px] leading-snug text-ink">{lang.sentence(allergens)}</p>
            {strict && <p className="mt-3 text-[18px] leading-snug text-ink">{lang.crossContact}</p>}
            <p className="mt-3 text-[18px] text-ink">{lang.thanks}</p>
            <div className="mt-6 border-t border-line pt-4" lang="en">
              <p className="text-[14px] font-semibold text-ink-2">In English</p>
              <p className="mt-1 text-[15px] leading-relaxed text-ink-2">{english}</p>
            </div>
          </>
        ) : (
          <p className="text-[17px] text-ink-2">Choose at least one allergen above to make your card.</p>
        )}
      </div>

      {allergens.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-3 print:hidden">
          <button type="button" className="btn" onClick={() => window.print()}>
            Print card
          </button>
          <button
            type="button"
            onClick={copy}
            className="min-h-12 rounded-[14px] border border-line px-5 text-[16px] font-semibold text-ink hover:border-ink-2"
          >
            {copied ? "Copied" : "Copy text"}
          </button>
        </div>
      )}

      {lang.spoken && allergens.length > 0 && (
        <div className="mt-8 print:hidden">
          <h3 className="text-[17px] font-semibold text-ink">How to say it</h3>
          <p className="mt-2 text-[16px] leading-relaxed text-ink-2">
            Capitals mark the stressed syllable. {lang.spoken(allergens)}
          </p>
        </div>
      )}
    </div>
  )
}
