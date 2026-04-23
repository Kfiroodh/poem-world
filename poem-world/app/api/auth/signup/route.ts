import { NextResponse } from 'next/server'
import { createUser, createSession, SESSION_COOKIE_NAME, SESSION_MAX_AGE } from '@/lib/auth'

export async function POST(request: Request) {
  const body = await request.json()
  const { name, email, password } = body

  if (!name || !email || !password) {
    return NextResponse.json({ error: 'Name, email, and password are required' }, { status: 400 })
  }

  try {
    const userId = await createUser(name, email, password)
    const token = await createSession(userId.toString())

    const response = NextResponse.json({ ok: true })
    response.cookies.set({
      name: SESSION_COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      sameSite: 'lax',
      maxAge: SESSION_MAX_AGE,
    })

    return response
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Signup failed' }, { status: 400 })
  }
}
