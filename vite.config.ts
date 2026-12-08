import type { IncomingMessage, ServerResponse } from "node:http"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig, type Plugin } from "vite"
import { deliverContact, readContactPayload } from "./server/contact-webhook.ts"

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

const contactWebhook = (): Plugin => ({
  name: "contact-webhook",
  configureServer(server) {
    return () => {
      server.middlewares.use(async (req, res, next) => {
        const path = req.url?.split("?")[0]
        if (path !== "/api/contact") {
          next()
          return
        }
        if (req.method !== "POST") {
          send(res, 405, { ok: false, delivered: false })
          return
        }
        try {
          const payload = readContactPayload(JSON.parse((await readBody(req)) || "null"))
          if (!payload) {
            send(res, 400, { ok: false, delivered: false })
            return
          }
          const result = await deliverContact(payload)
          send(res, result.ok ? 200 : 502, result)
        } catch {
          send(res, 400, { ok: false, delivered: false })
        }
      })
    }
  },
})

export default defineConfig({
  plugins: [react(), tailwindcss(), contactWebhook()],
})
