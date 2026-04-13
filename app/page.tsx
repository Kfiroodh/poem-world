'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { navodayaSchools, batchYears } from '@/lib/schools'

interface Memory {
  id: string
  image_url: string
  caption: string
  tag: string
  created_at: string
  user_id: string
  profiles?: { name: string }
}

export default function Home() {
  const [memories, setMemories] = useState<Memory[]>([])
  const [loading, setLoading] = useState(true)
  const [schoolTypeFilter, setSchoolTypeFilter] = useState('')
  const [schoolNameFilter, setSchoolNameFilter] = useState('')
  const [batchFilter, setBatchFilter] = useState('')
  const router = useRouter()

  useEffect(() => {
    fetchMemories()
  }, [schoolTypeFilter, schoolNameFilter, batchFilter])

  const fetchMemories = async () => {
    setLoading(true)
    let query = supabase
      .from('memories')
      .select('*')
      .order('created_at', { ascending: false })

    if (schoolTypeFilter) {
      query = query.eq('school_type', schoolTypeFilter)
    }
    if (schoolNameFilter) {
      query = query.eq('school_name', schoolNameFilter)
    }
    if (batchFilter) {
      query = query.eq('batch', batchFilter)
    }

    const { data: memoriesData, error } = await query
    if (error) {
      console.error('Error fetching memories:', error)
      alert('Error loading memories: ' + error.message)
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
        console.log('Fetched memories:', memoriesWithProfiles.length, 'memories')
        setMemories(memoriesWithProfiles)
      }
    } else {
      console.log('Fetched memories: 0 memories')
      setMemories([])
    }
    setLoading(false)
  }

  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
    }
    getUser()
  }, [])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    setUser(null)
    router.push('/')
  }

  if (loading) return <div className="text-center mt-10">Loading...</div>

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 mb-6">
              Navodaya
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                Memories
              </span>
            </h1>
            <p className="text-xl sm:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Relive the cherished moments from your school life. Share, explore, and connect with memories that shaped us.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {!user && (
                <button
                  onClick={() => router.push('/auth/login')}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-full font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Join the Community
                </button>
              )}
              {user && (
                <button
                  onClick={() => router.push('/upload')}
                  className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-8 py-3 rounded-full font-semibold hover:from-green-600 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Share Your Memory
                </button>
              )}
            </div>
          </div>
        </div>
        {/* Decorative elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-blue-200 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-purple-200 rounded-full opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-indigo-200 rounded-full opacity-20 animate-pulse delay-500"></div>
      </div>

      <header className="bg-white shadow-lg p-4 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Navodaya Memories
          </h1>
          <div>
            {user ? (
              <>
                <button onClick={() => router.push('/upload')} className="bg-blue-500 text-white px-4 py-2 rounded-lg mr-2 hover:bg-blue-600 transition-colors">Upload</button>
                <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors">Logout</button>
              </>
            ) : (
              <button onClick={() => router.push('/auth/login')} className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors">Login</button>
            )}
          </div>
        </div>
      </header>

      <div className="bg-white shadow-lg rounded-lg mx-4 mb-8 p-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">Explore Memories</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">School Type</label>
            <select
              value={schoolTypeFilter}
              onChange={(e) => {
                setSchoolTypeFilter(e.target.value)
                setSchoolNameFilter('')
              }}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            >
              <option value="">All Types</option>
              <option value="Navodaya">Navodaya</option>
              <option value="Non-Navodaya">Non-Navodaya</option>
            </select>
          </div>

          {schoolTypeFilter === 'Navodaya' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Navodaya School</label>
              <select
                value={schoolNameFilter}
                onChange={(e) => setSchoolNameFilter(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              >
                <option value="">All Schools</option>
                {navodayaSchools.map((school) => (
                  <option key={school} value={school}>{school}</option>
                ))}
              </select>
            </div>
          )}

          {schoolTypeFilter === 'Non-Navodaya' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">School Name</label>
              <input
                type="text"
                placeholder="Enter school name"
                value={schoolNameFilter}
                onChange={(e) => setSchoolNameFilter(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Batch</label>
            <select
              value={batchFilter}
              onChange={(e) => setBatchFilter(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            >
              <option value="">All Batches</option>
              {batchYears.map((year) => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 pb-8">
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : memories.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-2xl font-semibold text-gray-600 mb-2">No memories found</h3>
            <p className="text-gray-500">Try adjusting your filters or be the first to share a memory!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {memories.map((memory, index) => (
              <div
                key={memory.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={memory.image_url}
                    alt="Memory"
                    className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-5">
                  <div className="flex items-center mb-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                      {memory.profiles?.name?.charAt(0).toUpperCase() || '?'}
                    </div>
                    <p className="font-semibold text-gray-800 ml-3">{memory.profiles?.name || 'Unknown'}</p>
                  </div>
                  {memory.caption && (
                    <p className="text-gray-600 mb-3 line-clamp-2">{memory.caption}</p>
                  )}
                  {memory.tag && (
                    <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full font-medium">
                      #{memory.tag}
                    </span>
                  )}
                  <p className="text-xs text-gray-400 mt-3">
                    {new Date(memory.created_at).toLocaleDateString('en-IN', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
