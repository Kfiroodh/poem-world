export default function ContactPage() {
  return (
    <main className="container">
      <section className="section" style={{ maxWidth: '640px', margin: '3rem auto' }}>
        <h1 className="section-title">Contact Us</h1>
        <p className="card-text">Send your feedback, partnership requests, or support questions.</p>

        <form style={{ display: 'grid', gap: '1rem', marginTop: '2rem' }}>
          <input className="input" type="text" placeholder="Your name" required />
          <input className="input" type="email" placeholder="Your email" required />
          <textarea className="input" rows={5} placeholder="Message" required />
          <button className="button-primary" type="submit">Send message</button>
        </form>
      </section>
    </main>
  )
}
