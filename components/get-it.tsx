import Link from "next/link"
import { WaitlistForm } from "./waitlist-form"

// The page ends with the signup: the app is off the App Store for now.
export function GetIt() {
  return (
    <section id="waitlist" className="border-t border-line bg-[var(--sunken)]">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <img src="/app-icon.png" alt="The AllerLens app icon." width={88} height={88} className="rounded-[22.4%] shadow-[var(--lift)]" />
        <h2 className="display mt-8 max-w-[14ch] text-[44px] text-ink sm:text-[60px] lg:text-[80px]">Want to use it?</h2>
        <p className="mt-6 max-w-[30rem] text-[18px] leading-relaxed text-ink-2">
          AllerLens is off the App Store for now. Leave your email and we&apos;ll write if it comes back.
        </p>
        <WaitlistForm className="mt-8" />
        <Link href="/support" className="text-link mt-6 inline-flex min-h-11 items-center text-[17px]">
          Questions? Read the small print
        </Link>
      </div>
    </section>
  )
}
