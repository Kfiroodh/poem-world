import Link from 'next/link'

const premiumItems = [
  {
    title: 'Rays of Renewal',
    price: '₹99',
    slug: 'rays-of-renewal',
  },
  {
    title: 'The Golden Verse Subscription',
    price: '₹299/month',
    slug: 'subscription',
  },
]

export default function PremiumPage() {
  return (
    <main className="container">
      <section className="section">
        <h1 className="section-title">Premium Poems & Subscriptions</h1>
        <p className="card-text">Unlock exclusive poems and premium content using PayU secure payments.</p>

        <div className="cards" style={{ marginTop: '1.5rem' }}>
          {premiumItems.map((item) => (
            <article key={item.slug} className="card">
              <h2 className="card-title">{item.title}</h2>
              <p className="card-text">{item.price}</p>
              <Link href={`/api/payu/checkout?item=${item.slug}`} className="button-primary" style={{ marginTop: '1rem' }}>
                Purchase
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
