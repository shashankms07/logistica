import { useState } from 'react'
import { Link } from 'react-router-dom'
import useSlideIn from '../../hooks/useSlideIn.js'

const faqs = [
  { q: 'Which areas do you serve?', a: 'We provide transportation across India, with branches in Punjab, Rajasthan, Gujarat, Mumbai, Bengaluru, Chennai and more.' },
  { q: 'Can I track my shipment?', a: 'Yes. Our vehicles are equipped with GPS, and we offer SMS updates on their present location.' },
  { q: 'What container sizes are available?', a: 'We have 20 ft, 24 ft and 32 ft containers. Share your load details and we will help you choose.' },
  { q: 'How can I get a quote?', a: 'Message us on WhatsApp or call +91 9008411599.' },
  { q: 'Is support available at night?', a: 'Yes, our staff support is available 24/7.' },
]

const animations = [
  ['.faq-intro', 'from-left'],
  ['.faq-item', 'from-right'],
]

export default function Faq() {
  useSlideIn(animations)
  const [open, setOpen] = useState(0)

  return (
    <section className="faq">
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-5">
            <div className="faq-intro">
              <span className="d-block text-secondary text-uppercase fw-bold mb-2">FAQ</span>
              <h2>Frequently asked questions</h2>
              <p>Quick answers about our transport services. Still have a question? Talk to our team.</p>
              <Link to="/contact" className="btn btn-primary rounded-pill px-4 py-3">Contact Us</Link>
            </div>
          </div>

          <div className="col-lg-7">
            {faqs.map(({ q, a }, i) => (
              <div className={`faq-item${open === i ? ' open' : ''}`} key={q}>
                <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
                  <span>{q}</span>
                  <b aria-hidden="true">{open === i ? '−' : '+'}</b>
                </button>
                <div className="faq-answer">
                  <div><p>{a}</p></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}