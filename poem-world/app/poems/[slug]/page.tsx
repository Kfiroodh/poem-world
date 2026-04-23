import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getPoemBySlug } from '@/lib/poems'

interface PoemDetailPageProps {
  params: { slug: string }
}

export default async function PoemDetailPage({ params }: PoemDetailPageProps) {
  const { slug } = params

  let poem
  try {
    poem = await getPoemBySlug(slug)
  } catch (error) {
    notFound()
  }

  return (
    <main className="container">
      <section className="section">
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
          <div>
            {poem.category && (
              <p className="badge" style={{ backgroundColor: poem.category.color }}>
                {poem.category.name}
              </p>
            )}
            <h1 className="section-title">{poem.title}</h1>
            <p className="card-text">
              By {poem.author?.display_name || poem.author?.username || 'Anonymous'}
            </p>
            <div className="card-meta" style={{ marginTop: '1rem' }}>
              <span>{poem.like_count} likes</span>
              <span>{poem.view_count} views</span>
              <span>{new Date(poem.created_at).toLocaleDateString()}</span>
            </div>
          </div>
          {poem.is_premium && (
            <div className="premium-badge">
              <p className="badge" style={{ backgroundColor: '#f59e0b', color: '#000' }}>
                Premium
              </p>
            </div>
          )}
        </div>

        {poem.featured_image && (
          <img
            src={poem.featured_image}
            alt={poem.title}
            style={{ width: '100%', maxHeight: '400px', objectFit: 'cover', borderRadius: '8px', margin: '2rem 0' }}
          />
        )}

        <div className="poem-content" style={{ whiteSpace: 'pre-line', lineHeight: '1.8', fontSize: '1.1rem' }}>
          {poem.content}
        </div>

        {poem.tags && poem.tags.length > 0 && (
          <div style={{ marginTop: '2rem' }}>
            <h3>Tags:</h3>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {poem.tags.map((tag) => (
                <span key={tag} className="badge" style={{ backgroundColor: '#e5e7eb' }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid #e5e7eb' }}>
          <Link href="/poems" className="btn">
            ← Back to Poems
          </Link>
        </div>
      </section>
    </main>
  )
}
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
