'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

interface Memory {
  id: string
  image_url: string
  caption: string
  tag: string
  created_at: string
  user_id: string
  profiles?: { name: string }
}

export default function Feed() {
  const [memories, setMemories] = useState<Memory[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const fetchMemories = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/auth/login')
        return
      }
      const { data: profile } = await supabase.from('profiles').select('*').eq('id', user.id).single()
      if (!profile) {
        router.push('/dashboard')
        return
      }
      
      const { data: memoriesData, error } = await supabase
        .from('memories')
        .select('*')
        .eq('school_type', profile.school_type)
        .eq('school_name', profile.school_name)
        .eq('batch', profile.batch)
        .order('created_at', { ascending: false })
      
      if (error) {
        console.error(error)
        setLoading(false)
        return
      }

      // Fetch profile names for each memory
      if (memoriesData && memoriesData.length > 0) {
        const userIds = memoriesData.map(m => m.user_id)
        const { data: profilesData, error: profilesError } = await supabase
          .from('profiles')
          .select('id, name')
          .in('id', userIds)

        if (profilesError) {
          console.error('Error fetching profiles:', profilesError)
        } else {
          // Merge profile names with memories
          const memoriesWithProfiles = memoriesData.map(memory => ({
            ...memory,
            profiles: { name: profilesData?.find(p => p.id === memory.user_id)?.name || 'Unknown' }
          }))
          setMemories(memoriesWithProfiles)
        }
      } else {
        setMemories([])
      }
      setLoading(false)
    }
    fetchMemories()
  }, [router])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  if (loading) return <div className="text-center mt-10">Loading...</div>

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Navodaya Memories</h1>
        <div>
          <button onClick={() => router.push('/upload')} className="bg-blue-500 text-white px-4 py-2 rounded mr-2">Upload</button>
          <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded">Logout</button>
        </div>
      </header>
      <div className="container mx-auto p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {memories.map((memory) => (
          <div key={memory.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow transform hover:scale-105 duration-200">
            <img src={memory.image_url} alt="Memory" className="w-full h-48 object-cover" />
            <div className="p-4">
              <p className="font-semibold">{memory.profiles?.name || 'Unknown'}</p>
              <p className="text-gray-600">{memory.caption}</p>
              <p className="text-sm text-blue-500">{memory.tag}</p>
              <p className="text-xs text-gray-400">{new Date(memory.created_at).toLocaleDateString()}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}