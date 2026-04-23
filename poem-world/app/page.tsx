import Link from 'next/link'

const categories = ['Love', 'Sad', 'Motivational', 'Nature', 'Self-care']
const featured = [
  {
    title: 'A Quiet Moonlight',
    author: 'Ayesha',
    category: 'Nature',
    excerpt: 'Soft whispers beneath the moonlight, where the world slows down and hearts breathe quietly.',
    slug: 'quiet-moonlight',
  },
  {
    title: 'Untold Dreams',
    author: 'Rohan',
    category: 'Motivational',
    excerpt: 'Bravery is built by the dreams we choose to chase, even when the road is uncertain.',
    slug: 'untold-dreams',
  },
]

export default function HomePage() {
  return (
    <main className="container">
      <header className="header">
        <div>
          <p className="badge">Poem World</p>
          <h1 className="hero-title">Where poetry meets heart and premium stories come alive.</h1>
          <p className="hero-description">
            Discover touching poems, follow your favorite authors, and unlock exclusive premium content
            with seamless PayU payments.
          </p>
          <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link href="/auth/signup" className="button-primary">Join Poem World</Link>
            <Link href="/premium" className="button-primary">Explore Premium</Link>
          </div>
        </div>
        <div style={{ minWidth: '280px', background: '#eef2ff', borderRadius: '24px', padding: '1.5rem' }}>
          <p style={{ margin: 0, color: '#334155', fontWeight: 700 }}>Featured Poem</p>
          <h2 style={{ margin: '1rem 0 0.5rem' }}>The Quiet Glow</h2>
          <p style={{ margin: 0, color: '#64748b' }}>
            A premium collection of timeless verses for soulful readers.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="section-title">Browse Categories</div>
        <div className="cards">
          {categories.map((category) => (
            <article key={category} className="card">
              <h3 className="card-title">{category}</h3>
              <p className="card-text">Curated poems that match your mood and bring your emotions to life.</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-title">Featured Poems</div>
        <div className="grid cards">
          {featured.map((poem) => (
            <article key={poem.slug} className="card">
              <p className="badge">{poem.category}</p>
              <h3 className="card-title">{poem.title}</h3>
              <p className="card-text">{poem.excerpt}</p>
              <p style={{ marginTop: '1rem', color: '#334155', fontWeight: 600 }}>{poem.author}</p>
              <Link href={`/poems/${poem.slug}`} style={{ marginTop: '1rem', display: 'inline-block', color: '#0ea5e9' }}>
                Read more →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-title">Quick Actions</div>
        <div className="cards">
          <div className="card">
            <h3 className="card-title">Search poems</h3>
            <p className="card-text">Find your next favorite poem by category, author, or mood.</p>
          </div>
          <div className="card">
            <h3 className="card-title">Author profiles</h3>
            <p className="card-text">Follow writers and discover their complete collections.</p>
          </div>
          <div className="card">
            <h3 className="card-title">Premium access</h3>
            <p className="card-text">Subscribe for exclusive stories and early releases.</p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div>Poem World • Write, read, and share poetry with confidence.</div>
      </footer>
    </main>
  )
}
