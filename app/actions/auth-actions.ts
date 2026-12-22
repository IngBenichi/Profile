"use server"

import { cookies } from "next/headers"

const SESSION_COOKIE = "amplifygen3.session_token"

function backend() {
  const url = process.env.AMPLIFY_BACKEND_URL
  const key = process.env.AMPLIFY_BACKEND_PUBLISHABLE_KEY
  if (!url || !key || !process.env.ADMIN_EMAIL) return null
  return { url, headers: { apikey: key, "content-type": "application/json", origin: new URL(url).origin } }
}

export async function login(email: string, password: string) {
  const api = backend()
  if (!api) return { success: false, error: "Authentication is not configured" }
  const invalid = { success: false, error: "Invalid email or password" }
  if (email.trim().toLowerCase() !== process.env.ADMIN_EMAIL!.toLowerCase()) return invalid

  const answer = await fetch(`${api.url}/auth/sign-in/email`, {
    method: "POST",
    headers: api.headers,
    body: JSON.stringify({ email: email.trim(), password }),
    cache: "no-store",
  })
  if (!answer.ok) return invalid

  for (const line of answer.headers.getSetCookie()) {
    const [pair, ...attributes] = line.split(";")
    const name = pair.slice(0, pair.indexOf("=")).trim()
    const value = pair.slice(pair.indexOf("=") + 1)
    // El backend también limpia variantes antiguas con valor vacío.
    if (!name.endsWith(SESSION_COOKIE) || !value) continue
    const maxAge = attributes.find((a) => a.trim().toLowerCase().startsWith("max-age="))?.split("=")[1]
    ;(await cookies()).set(name, decodeURIComponent(value), {
      httpOnly: true,
      secure: name.startsWith("__"),
      sameSite: "lax",
      path: "/",
      maxAge: Number(maxAge) || undefined,
    })
    return { success: true }
  }
  return invalid
}

export async function logout() {
  const api = backend()
  const store = await cookies()
  const session = store.getAll().filter((c) => c.name.endsWith(SESSION_COOKIE))
  if (api && session.length) {
    await fetch(`${api.url}/auth/sign-out`, {
      method: "POST",
      headers: { ...api.headers, cookie: session.map((c) => `${c.name}=${encodeURIComponent(c.value)}`).join("; ") },
      body: "{}",
      cache: "no-store",
    }).catch(() => {})
  }
  for (const c of session) store.set(c.name, "", { maxAge: 0, path: "/", secure: c.name.startsWith("__") })
  return { success: true }
}
