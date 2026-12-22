import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { createServerAuth } from "@aws-amplifygen3/auth-js/server"

// Sesión validada contra el backend de Amplify; solo ADMIN_EMAIL es administrador.
export async function getSession() {
  const baseUrl = process.env.AMPLIFY_BACKEND_URL
  const publishableKey = process.env.AMPLIFY_BACKEND_PUBLISHABLE_KEY
  const adminEmail = process.env.ADMIN_EMAIL?.toLowerCase()
  const cookieStore = await cookies()
  if (!baseUrl || !publishableKey || !adminEmail) return null

  const auth = createServerAuth({ baseUrl: `${baseUrl}/auth`, publishableKey, cookies: cookieStore })
  const { data } = await auth.getUser()
  return data.user?.email.toLowerCase() === adminEmail ? { email: data.user.email } : null
}

export async function requireAdmin() {
  const session = await getSession()
  if (!session) redirect("/admin/login")
  return session
}
