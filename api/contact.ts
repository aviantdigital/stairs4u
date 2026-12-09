import type { IncomingMessage, ServerResponse } from "node:http"

export type ContactPayload = {
  reference: string
  name: string
  email: string
  phone: string
  market: string
  project: string
  design: string
  message: string
  submittedAt: string
}

export type DeliveryResult = {
  ok: boolean
  delivered: boolean
}

const clip = (value: unknown, max: number) => String(value ?? "").trim().slice(0, max)

const emailOk = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

export const readContactPayload = (body: unknown): ContactPayload | null => {
  if (!body || typeof body !== "object") return null
  const record = body as Record<string, unknown>
  const name = clip(record.name, 200)
  const email = clip(record.email, 200)
  const message = clip(record.message, 4000)
  if (!name || !emailOk(email) || !message) return null
  const given = clip(record.reference, 32)
  return {
    reference: given || `S4U-${crypto.randomUUID().slice(0, 4).toUpperCase()}`,
    name,
    email,
    phone: clip(record.phone, 40),
    market: clip(record.market, 40),
    project: clip(record.project, 160),
    design: clip(record.design, 80),
    message,
    submittedAt: new Date().toISOString(),
  }
}

export const deliverContact = async (payload: ContactPayload): Promise<DeliveryResult> => {
  const url = process.env.CONTACT_WEBHOOK_URL?.trim()
  if (!url) return { ok: true, delivered: false }
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    })
    if (!response.ok) return { ok: false, delivered: false }
    return { ok: true, delivered: true }
  } catch {
    return { ok: false, delivered: false }
  }
}

const readBody = async (req: IncomingMessage) => {
  const chunks: Buffer[] = []
  for await (const chunk of req) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk)
  }
  return Buffer.concat(chunks).toString("utf8")
}

const send = (res: ServerResponse, status: number, body: unknown) => {
  res.statusCode = status
  res.setHeader("content-type", "application/json")
  res.end(JSON.stringify(body))
}

const handler = async (req: IncomingMessage, res: ServerResponse) => {
  if (req.method !== "POST") {
    send(res, 405, { ok: false, delivered: false })
    return
  }
  let parsed: unknown
  try {
    parsed = JSON.parse((await readBody(req)) || "null")
  } catch {
    send(res, 400, { ok: false, delivered: false })
    return
  }
  const payload = readContactPayload(parsed)
  if (!payload) {
    send(res, 400, { ok: false, delivered: false })
    return
  }
  const result = await deliverContact(payload)
  send(res, result.ok ? 200 : 502, result)
}

export default handler
