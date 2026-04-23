import Link from 'next/link'
import { getPoems, getCategories } from '@/lib/poems'

export default async function PoemsPage() {
  const [poems, categories] = await Promise.all([
    getPoems(20), // Get first 20 poems
    getCategories()
  ])

  return (
    <main className="container">
      <section className="section">
        <h1 className="section-title">Explore Poems</h1>
        <div className="search-filter">
          <input className="input" type="search" placeholder="Search poems, authors, or keywords" />
          <select className="select">
            <option>All categories</option>
            {categories.map((category) => (
              <option key={category.id}>{category.name}</option>
            ))}
          </select>
          <select className="select">
            <option>Latest</option>
            <option>Popular</option>
            <option>Trending</option>
          </select>
        </div>

        <div className="cards">
          {poems.length === 0 ? (
            <div className="card">
              <h2 className="card-title">No poems yet</h2>
              <p className="card-text">Be the first to share a poem!</p>
              <Link href="/auth/signup" className="btn">Get Started</Link>
            </div>
          ) : (
            poems.map((poem) => (
              <article key={poem.id} className="card">
                {poem.category && (
                  <p className="badge" style={{ backgroundColor: poem.category.color }}>
                    {poem.category.name}
                  </p>
                )}
                <h2 className="card-title">
                  <Link href={`/poems/${poem.slug}`}>{poem.title}</Link>
                </h2>
                <p className="card-text">
                  By {poem.author?.display_name || poem.author?.username || 'Anonymous'}
                </p>
                {poem.excerpt && (
                  <p className="card-text">{poem.excerpt}</p>
                )}
                <div className="card-meta">
                  <span>{poem.like_count} likes</span>
                  <span>{poem.view_count} views</span>
                </div>
                <Link href={`/poems/${poem.slug}`} className="nav-link">
                  Read the poem →
                </Link>
              </article>
            ))
          )}
        </div>
      </section>
    </main>
  )
}
