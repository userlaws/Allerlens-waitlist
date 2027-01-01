import Link from "next/link"

// A plain button that jumps to the signup form at the bottom of the home page.
export function WaitlistLink({ className = "", label = "Join the waitlist" }: { className?: string; label?: string }) {
  return (
    <Link href="/#waitlist" className={`btn ${className}`}>
      {label}
    </Link>
  )
}
