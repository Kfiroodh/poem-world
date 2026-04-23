import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { getUserBySessionToken, SESSION_COOKIE_NAME } from '@/lib/auth'

export async function GET() {
  const token = cookies().get(SESSION_COOKIE_NAME)?.value
  if (!token) {
    return NextResponse.json({ user: null })
  }

  const user = await getUserBySessionToken(token)
  if (!user) {
    return NextResponse.json({ user: null })
  }

  return NextResponse.json({
    user: {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
    },
  })
}
