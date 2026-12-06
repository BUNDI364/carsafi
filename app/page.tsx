import BookingForm from "@/components/BookingForm";
import { faqs, services, site, steps } from "@/lib/site";

export default function Home() {
  const waLink = `https://wa.me/${site.whatsapp}`;

  return (
    <>
      <header className="nav">
        <div className="container nav-inner">
          <a href="#top" className="brand" aria-label={`${site.name} home`}>
            <span className="brand-mark">🚗</span> {site.name}
          </a>
          <nav aria-label="Main">
            <a href="#services">Services</a>
            <a href="#how">How it works</a>
            <a href="#faq">FAQ</a>
            <a href="#book" className="btn btn-small">Book now</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container hero-inner">
            <p className="eyebrow">Car services · {site.city}</p>
            <h1>{site.tagline}</h1>
            <p className="lead">{site.description}</p>
            <div className="hero-actions">
              <a href="#book" className="btn btn-primary">Book a service</a>
              <a href={waLink} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">
                Chat on WhatsApp
              </a>
            </div>
            <ul className="trust">
              <li>✔ Quote before work starts</li>
              <li>✔ Wash, service and repairs in one place</li>
              <li>✔ Booking confirmed on WhatsApp</li>
            </ul>
          </div>
        </section>

        <section id="services" className="section">
          <div className="container">
            <h2>Our services</h2>
            <p className="section-sub">Everything your car needs, from a quick wash to a full repair.</p>
            <div className="grid">
              {services.map((s) => (
                <article key={s.id} className="card">
                  <div className="card-icon" aria-hidden="true">{s.icon}</div>
                  <h3>{s.title}</h3>
                  <p>{s.blurb}</p>
                  <ul>
                    {s.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="how" className="section section-alt">
          <div className="container">
            <h2>How it works</h2>
            <ol className="steps">
              {steps.map((s) => (
                <li key={s.n}>
                  <span className="step-n">{s.n}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="book" className="section">
          <div className="container book">
            <div>
              <h2>Book your service</h2>
              <p className="section-sub">
                Fill in the form and your booking opens in WhatsApp, ready to send. We will reply to confirm your time.
              </p>
              <ul className="contact">
                <li>📍 {site.city}</li>
                <li>🕒 {site.hours}</li>
                <li>📞 <a href={`tel:+${site.whatsapp}`}>{site.phoneDisplay}</a></li>
                <li>✉️ <a href={`mailto:${site.email}`}>{site.email}</a></li>
              </ul>
            </div>
            <BookingForm />
          </div>
        </section>

        <section id="faq" className="section section-alt">
          <div className="container narrow">
            <h2>Frequently asked questions</h2>
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
