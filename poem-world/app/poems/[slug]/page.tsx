import { useParams } from 'next/navigation'

const poemMap: Record<string, { title: string; author: string; category: string; content: string; premium: boolean }> = {
  'ink-of-the-midnight-hour': {
    title: 'Ink of the Midnight Hour',
    author: 'Nitya',
    category: 'Sad',
    content: 'The night ink spills memories that even the stars cannot carry quietly...',
    premium: false,
  },
  'rays-of-renewal': {
    title: 'Rays of Renewal',
    author: 'Ishaan',
    category: 'Motivational',
    content: 'Bold mornings rise with courage, turning every doubt into a quiet promise...',
    premium: true,
  },
  'whispers-of-love': {
    title: 'Whispers of Love',
    author: 'Mira',
    category: 'Love',
    content: 'Soft words linger like petals, painting desires in gentle hues across the heart.',
    premium: false,
  },
}

export default function PoemDetailPage() {
  const params = useParams()
  const slug = params?.slug as string
  const poem = poemMap[slug]

  if (!poem) {
    return (
      <main className="container">
        <section className="section">
          <h1 className="section-title">Poem not found</h1>
          <p className="card-text">The poem you are looking for is unavailable.</p>
        </section>
      </main>
    )
  }

  return (
    <main className="container">
      <section className="section">
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
          <div>
            <p className="badge">{poem.category}</p>
            <h1 className="section-title">{poem.title}</h1>
            <p className="card-text">By {poem.author}</p>
          </div>
          {poem.premium && (
            <span className="badge" style={{ background: '#fee2e2', color: '#b91c1c' }}>
              Premium
            </span>
          )}
        </div>
        <article className="card" style={{ marginTop: '1.5rem' }}>
          <p className="card-text" style={{ whiteSpace: 'pre-line', lineHeight: 1.9 }}>
            {poem.content}
          </p>
        </article>
      </section>
    </main>
  )
}
