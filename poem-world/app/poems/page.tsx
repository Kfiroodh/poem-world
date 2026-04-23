import Link from 'next/link'

const poems = [
  {
    title: 'Ink of the Midnight Hour',
    author: 'Nitya',
    category: 'Sad',
    slug: 'ink-of-the-midnight-hour',
  },
  {
    title: 'Rays of Renewal',
    author: 'Ishaan',
    category: 'Motivational',
    slug: 'rays-of-renewal',
  },
  {
    title: 'Whispers of Love',
    author: 'Mira',
    category: 'Love',
    slug: 'whispers-of-love',
  },
]

export default function PoemsPage() {
  return (
    <main className="container">
      <section className="section">
        <h1 className="section-title">Explore Poems</h1>
        <div className="search-filter">
          <input className="input" type="search" placeholder="Search poems, authors, or keywords" />
          <select className="select">
            <option>All categories</option>
            <option>Love</option>
            <option>Sad</option>
            <option>Motivational</option>
            <option>Nature</option>
          </select>
          <select className="select">
            <option>Latest</option>
            <option>Popular</option>
            <option>Trending</option>
          </select>
        </div>

        <div className="cards">
          {poems.map((poem) => (
            <article key={poem.slug} className="card">
              <p className="badge">{poem.category}</p>
              <h2 className="card-title">{poem.title}</h2>
              <p className="card-text">By {poem.author}</p>
              <Link href={`/poems/${poem.slug}`} className="nav-link">
                Read the poem →
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
