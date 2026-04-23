import Link from 'next/link'

const posts = [
  {
    title: 'How to Write Poetry That Resonates',
    slug: 'write-poetry-that-resonates',
  },
  {
    title: 'Finding Your Voice in Poem World',
    slug: 'find-your-voice',
  },
]

export default function BlogPage() {
  return (
    <main className="container">
      <section className="section">
        <h1 className="section-title">Poetry Blog</h1>
        <p className="card-text">Read poetry tips, creator stories, and inspiration for your next verse.</p>

        <div className="cards" style={{ marginTop: '1.5rem' }}>
          {posts.map((post) => (
            <article key={post.slug} className="card">
              <h2 className="card-title">{post.title}</h2>
              <Link href="#" className="nav-link">
                Read article →
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
