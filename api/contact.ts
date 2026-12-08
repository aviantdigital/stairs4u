import type { IncomingMessage, ServerResponse } from "node:http"
import { deliverContact, readContactPayload } from "../server/contact-webhook.ts"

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
