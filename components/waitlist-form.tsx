"use client"

import type React from "react"
import { useState, useId } from "react"
import { CheckCircleIcon, ExclamationCircleIcon } from "@/components/icons"

type Status = "idle" | "loading" | "success" | "error"

// A pill on light grey, matching the pill button beside it
const inputClass =
  "h-12 w-full min-w-0 rounded-full border border-transparent bg-surface px-5 text-[16px] text-ink placeholder:text-[var(--placeholder)] transition-colors focus:border-ink"

function Notice({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div role="status" className={`flex max-w-md gap-3 rounded-2xl bg-surface p-5 text-ink ${className}`}>
      <CheckCircleIcon size={24} className="mt-0.5 shrink-0 text-ink" />
      <div className="text-left">
        <p className="font-semibold">{title}</p>
        <p className="mt-1 text-[15px] text-ink-2">{children}</p>
      </div>
    </div>
  )
}

export function WaitlistForm({ className = "" }: { className?: string }) {
  const id = useId()
  const [email, setEmail] = useState("")
  const [honeypot, setHoneypot] = useState("")
  const [status, setStatus] = useState<Status>("idle")
  const [errorMessage, setErrorMessage] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error")
      setErrorMessage("That email address doesn't look complete. Check it and try again.")
      return
    }

    setStatus("loading")

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, website: honeypot }),
      })
      if (!res.ok) throw new Error("Failed to join waitlist")
      setStatus("success")
    } catch (error) {
      console.error(error)
      setStatus("error")
      setErrorMessage("We couldn't add you just now. Try again in a minute, or email allerlens.app@gmail.com.")
    }
  }

  if (status === "success") {
    return (
      <Notice title="Check your email" className={className}>
        We sent a confirmation link to <strong className="font-semibold text-ink">{email}</strong>. Open it to keep
        your spot. If you joined before, you may not get a new one.
      </Notice>
    )
  }

  const errorId = `${id}-error`

  return (
    <form onSubmit={handleSubmit} noValidate className={`max-w-md ${className}`}>
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor={`${id}-email`} className="sr-only">
          Email address
        </label>
        <input
          id={`${id}-email`}
          type="email"
          placeholder="Your email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (status === "error") setStatus("idle")
          }}
          className={inputClass}
          autoComplete="email"
          aria-invalid={status === "error"}
          aria-describedby={status === "error" ? errorId : undefined}
          required
        />
        <button type="submit" disabled={status === "loading"} className="btn shrink-0">
          {status === "loading" ? "Adding you…" : "Join the waitlist"}
        </button>
      </div>

      {status === "error" && (
        <p id={errorId} role="alert" className="mt-3 flex items-start gap-2 text-left text-[15px] text-avoid">
          <ExclamationCircleIcon size={18} className="mt-0.5 shrink-0" />
          {errorMessage}
        </p>
      )}

      <input
        type="text"
        name="website"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <p className="mt-3 text-[14px] leading-snug text-ink-2">
        We only use your email to tell you about AllerLens. See the{" "}
        <a href="/privacy" className="text-link">
          privacy policy
        </a>
        .
      </p>
    </form>
  )
}
