/**
 * Sends the launch email (emails/LaunchAnnouncement.tsx) to confirmed waitlist signups.
 *
 * Needs DATABASE_URL, RESEND_API_KEY and RESEND_FROM in the environment (RESEND_REPLY_TO is optional),
 * the same values the live site uses on Vercel.
 *
 *   npx tsx scripts/send-launch-email.tsx                      dry run: counts recipients, writes a preview, sends nothing
 *   npx tsx scripts/send-launch-email.tsx --test you@x.com     sends one copy to that address only
 *   npx tsx scripts/send-launch-email.tsx --send --count=N     sends to everyone; N must equal the dry run's count
 *
 * Only rows with status 'subscribed' (people who clicked the confirm link) get it. Each sent id is written to
 * scripts/.launch-email-sent.json, and Resend gets an idempotency key per id, so running it twice never sends twice.
 */
import { neon } from "@neondatabase/serverless"
import { Resend } from "resend"
import { render } from "@react-email/render"
import { existsSync, readFileSync, writeFileSync } from "node:fs"
import { join } from "node:path"
import LaunchAnnouncement, { SUBJECT } from "../emails/LaunchAnnouncement"

const LOG = join(__dirname, ".launch-email-sent.json")
const PREVIEW = join(__dirname, "launch-email-preview.html")
const UNSUB_BASE = "https://www.allerlens.app/api/unsubscribe"
const PAUSE_MS = 600 // Resend's default limit is 2 requests a second

const args = process.argv.slice(2)
const flag = (name: string) => args.find((a) => a === `--${name}` || a.startsWith(`--${name}=`))
const value = (name: string) => {
  const i = args.indexOf(`--${name}`)
  if (i >= 0) return args[i + 1]
  return flag(name)?.split("=")[1]
}

function need(name: string) {
  const v = process.env[name]
  if (!v) {
    console.error(`${name} is not set`)
    process.exit(1)
  }
  return v
}

async function sendOne(resend: Resend, to: string, id: number, idempotencyKey?: string) {
  const html = await render(LaunchAnnouncement({ email: to, id }))
  const text = await render(LaunchAnnouncement({ email: to, id }), { plainText: true })
  const unsub = `${UNSUB_BASE}?id=${id}&email=${encodeURIComponent(to)}`
  const { error } = await resend.emails.send(
    {
      from: need("RESEND_FROM"),
      to,
      replyTo: process.env.RESEND_REPLY_TO,
      subject: SUBJECT,
      html,
      text,
      headers: {
        "List-Unsubscribe": `<${unsub}>, <mailto:unsubscribe@allerlens.app>`,
        "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
        "List-Id": "AllerLens <waitlist.allerlens.app>",
      },
    },
    idempotencyKey ? { idempotencyKey } : undefined,
  )
  if (error) throw new Error(`${error.name}: ${error.message}`)
}

async function main() {
  const sql = neon(need("DATABASE_URL"))
  const rows = (await sql`SELECT id, email FROM waitlist WHERE status = 'subscribed' ORDER BY id`) as {
    id: number
    email: string
  }[]

  const sent: number[] = existsSync(LOG) ? JSON.parse(readFileSync(LOG, "utf8")) : []
  const todo = rows.filter((r) => !sent.includes(r.id))

  writeFileSync(PREVIEW, await render(LaunchAnnouncement({ email: "preview@example.com", id: 0 })))
  console.log(`Confirmed signups: ${rows.length}. Already sent: ${sent.length}. Left to send: ${todo.length}.`)
  console.log(`Preview written to ${PREVIEW}`)

  const testTo = value("test")
  if (testTo) {
    const resend = new Resend(need("RESEND_API_KEY"))
    await sendOne(resend, testTo, 0)
    console.log(`Sent one test copy to ${testTo}. Its unsubscribe link points at id 0, which matches no one.`)
    return
  }

  if (!flag("send")) {
    console.log("Dry run, nothing sent. To send: --send --count=" + todo.length)
    return
  }
  if (Number(value("count")) !== todo.length) {
    console.error(`--count must equal the number left to send (${todo.length}). Nothing sent.`)
    process.exit(1)
  }

  const resend = new Resend(need("RESEND_API_KEY"))
  let ok = 0
  for (const r of todo) {
    try {
      await sendOne(resend, r.email, r.id, `launch-2026-12/${r.id}`)
      sent.push(r.id)
      writeFileSync(LOG, JSON.stringify(sent))
      ok++
    } catch (e) {
      console.error(`id ${r.id}: ${(e as Error).message}`)
    }
    await new Promise((res) => setTimeout(res, PAUSE_MS))
  }
  console.log(`Sent ${ok} of ${todo.length}.`)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
