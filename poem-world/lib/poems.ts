import { supabase } from './supabase'

export interface Poem {
  id: string
  title: string
  slug: string
  content: string
  excerpt?: string
  featured_image?: string
  author_id: string
  category_id?: string
  tags?: string[]
  is_premium: boolean
  is_published: boolean
  view_count: number
  like_count: number
  created_at: string
  updated_at: string
  author?: {
    username?: string
    display_name?: string
    avatar_url?: string
  }
  category?: {
    name: string
    slug: string
    color: string
  }
}

export interface Category {
  id: string
  name: string
  slug: string
  description?: string
  color: string
}

// Get all published poems with pagination
export async function getPoems(limit = 10, offset = 0) {
  const { data, error } = await supabase
    .from('poems')
    .select(`
      *,
      author:user_profiles(username, display_name, avatar_url),
      category:categories(name, slug, color)
    `)
    .eq('is_published', true)
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1)

  if (error) throw error
  return data as Poem[]
}

// Get poem by slug
export async function getPoemBySlug(slug: string) {
  const { data, error } = await supabase
    .from('poems')
    .select(`
      *,
      author:user_profiles(username, display_name, avatar_url),
      category:categories(name, slug, color)
    `)
    .eq('slug', slug)
    .eq('is_published', true)
    .single()

  if (error) throw error
  return data as Poem
}

// Get poems by category
export async function getPoemsByCategory(categorySlug: string, limit = 10, offset = 0) {
  const { data, error } = await supabase
    .from('poems')
    .select(`
      *,
      author:user_profiles(username, display_name, avatar_url),
      category:categories(name, slug, color)
    `)
    .eq('is_published', true)
    .eq('category.slug', categorySlug)
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1)

  if (error) throw error
  return data as Poem[]
}

// Get poems by author
export async function getPoemsByAuthor(authorId: string, limit = 10, offset = 0) {
  const { data, error } = await supabase
    .from('poems')
    .select(`
      *,
      author:user_profiles(username, display_name, avatar_url),
      category:categories(name, slug, color)
    `)
    .eq('author_id', authorId)
    .eq('is_published', true)
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1)

  if (error) throw error
  return data as Poem[]
}

// Create a new poem
export async function createPoem(poemData: {
  title: string
  content: string
  excerpt?: string
  featured_image?: string
  category_id?: string
  tags?: string[]
  is_premium?: boolean
  is_published?: boolean
}) {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  // Generate slug from title
  const slug = poemData.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

  const { data, error } = await supabase
    .from('poems')
    .insert({
      ...poemData,
      slug,
      author_id: user.id,
      is_premium: poemData.is_premium || false,
      is_published: poemData.is_published !== false
    })
    .select()
    .single()

  if (error) throw error
  return data as Poem
}

// Update a poem
export async function updatePoem(id: string, updates: Partial<{
  title: string
  content: string
  excerpt: string
  featured_image: string
  category_id: string
  tags: string[]
  is_premium: boolean
  is_published: boolean
}>) {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  // Regenerate slug if title changed
  let slug
  if (updates.title) {
    slug = updates.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
  }

  const { data, error } = await supabase
    .from('poems')
    .update({ ...updates, ...(slug && { slug }) })
    .eq('id', id)
    .eq('author_id', user.id)
    .select()
    .single()

  if (error) throw error
  return data as Poem
}

// Delete a poem
export async function deletePoem(id: string) {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  const { error } = await supabase
    .from('poems')
    .delete()
    .eq('id', id)
    .eq('author_id', user.id)

  if (error) throw error
}

// Get all categories
export async function getCategories() {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('name')

  if (error) throw error
  return data as Category[]
}

// Like/unlike a poem
export async function toggleLike(poemId: string) {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  // Check if already liked
  const { data: existing } = await supabase
    .from('poem_likes')
    .select('id')
    .eq('poem_id', poemId)
    .eq('user_id', user.id)
    .single()

  if (existing) {
    // Unlike
    const { error } = await supabase
      .from('poem_likes')
      .delete()
      .eq('poem_id', poemId)
      .eq('user_id', user.id)

    if (error) throw error
    return false // unliked
  } else {
    // Like
    const { error } = await supabase
      .from('poem_likes')
      .insert({ poem_id: poemId, user_id: user.id })

    if (error) throw error
    return true // liked
  }
}

// Check if user liked a poem
export async function hasLiked(poemId: string) {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return false

  const { data } = await supabase
    .from('poem_likes')
    .select('id')
    .eq('poem_id', poemId)
    .eq('user_id', user.id)
    .single()

  return !!data
}

// Get user's profile
export async function getUserProfile(userId?: string) {
  const targetUserId = userId || (await supabase.auth.getUser()).data.user?.id
  if (!targetUserId) throw new Error('Not authenticated')

  const { data, error } = await supabase
    .from('user_profiles')
    .select('*')
    .eq('id', targetUserId)
    .single()

  if (error && error.code !== 'PGRST116') throw error // PGRST116 is "not found"
  return data
}

// Update user profile
export async function updateUserProfile(updates: {
  username?: string
  display_name?: string
  bio?: string
  avatar_url?: string
  website?: string
  location?: string
}) {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  const { data, error } = await supabase
    .from('user_profiles')
    .upsert({
      id: user.id,
      ...updates,
      updated_at: new Date().toISOString()
    })
    .select()
    .single()

  if (error) throw error
  return data
}