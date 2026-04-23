import { useParams } from 'next/navigation'

const authorProfiles: Record<string, { name: string; bio: string; poems: string[] }> = {
  ayesha: {
    name: 'Ayesha',
    bio: 'A poet weaving gentle emotion into every line, Ayesha writes about nature, love, and quiet transformation.',
    poems: ['quiet-moonlight', 'moonlit-echoes'],
  },
  rohan: {
    name: 'Rohan',
    bio: 'A storyteller of courage and change, Rohan publishes motivational poems for modern dreamers.',
    poems: ['untold-dreams'],
  },
}

export default function AuthorProfilePage() {
  const params = useParams()
  const id = params?.id as string
  const author = authorProfiles[id]

  if (!author) {
    return (
      <main className="container">
        <section className="section">
          <h1 className="section-title">Author not found</h1>
          <p className="card-text">We could not locate that author profile.</p>
        </section>
      </main>
    )
  }

  return (
    <main className="container">
      <section className="section">
        <h1 className="section-title">{author.name}</h1>
        <p className="card-text">{author.bio}</p>

        <div className="section" style={{ marginTop: '2rem' }}>
          <h2 className="section-title">Published Poems</h2>
          <div className="cards">
            {author.poems.map((slug) => (
              <article key={slug} className="card">
                <h3 className="card-title">{slug.replace(/-/g, ' ')}</h3>
                <p className="card-text">A thoughtful poem from Poem World.</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
