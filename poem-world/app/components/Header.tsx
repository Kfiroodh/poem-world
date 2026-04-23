"use client"

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import type { User } from '@supabase/supabase-js'

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/poems', label: 'Poems' },
  { href: '/premium', label: 'Premium' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
]

export default function Header() {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser()
      setUser(data.user)
    }
    getUser()

    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null)
    })

    return () => {
      authListener.subscription.unsubscribe()
    }
  }, [])

  const handleLogout = async () => {
    await supabase.auth.signOut()
  }

  return (
    <header className="container header">
      <div>
        <Link href="/" className="nav-link" style={{ fontSize: '1.25rem', fontWeight: 800 }}>
          Poem World
        </Link>
      </div>
      <nav className="nav-links">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href} className="nav-link">
            {item.label}
          </Link>
        ))}
        {user ? (
          <>
            <Link href="/dashboard" className="nav-link">
              Dashboard
            </Link>
            <button onClick={handleLogout} className="nav-link" style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link href="/auth/login" className="nav-link">
              Login
            </Link>
            <Link href="/auth/signup" className="nav-link">
              Signup
            </Link>
          </>
        )}
      </nav>
    </header>
  )
}