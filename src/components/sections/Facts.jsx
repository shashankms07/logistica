import { useState } from 'react'
import { Link } from 'react-router-dom'
import Counter from '../Counter.jsx'
import useSlideIn from '../../hooks/useSlideIn.js'

const reasons = [
  { icon: 'fa-map-marker-alt', title: 'Live GPS tracking', text: 'Know where your vehicle is while it is on the move, with SMS updates on its location.', image: '/img/carousel-2.jpg' },
  { icon: 'fa-shield-alt', title: 'Safe handling', text: 'Our staff receive specialised training for the safe transport of delicate equipment.', image: '/img/feature.jpg' },
  { icon: 'fa-globe-asia', title: 'Pan-India network', text: 'Branches in Punjab, Rajasthan, Gujarat, Mumbai, Bengaluru, Chennai and more.', image: '/img/carousel-1.jpg' },
  { icon: 'fa-headset', title: '24/7 support', text: 'Our team is available at any time to answer your queries during transit.', image: '/img/about.jpg' },
]

const stats = [
  { end: 230, suffix: '+', label: 'Own vehicles' },
  { end: 16, suffix: '+', label: 'Major clients' },
  { start: 1950, end: 1991, label: 'Established' },
]

const animations = [
  ['.pro-head, .pro-media', 'from-left'],
  ['.pro-row', 'from-right'],
  ['.pro-stats > div:nth-child(-n+2)', 'from-left'],
  ['.pro-stats > div:nth-child(n+3)', 'from-right'],
]

export default function Facts() {
  useSlideIn(animations)
  const [active, setActive] = useState(0)

  return (
    <section className="pro overflow-hidden">
      <div className="container">
        <div className="pro-head">
          <span className="pro-eyebrow">Why Choose Us</span>
          <h2>Built to move your business forward</h2>
          <p>Choose a point to see how we take care of your shipments.</p>
        </div>

        <div className="pro-main">
          <div className="pro-media">
            {reasons.map(({ image, title }, i) => (
              <img key={title} src={image} alt={title} className={i === active ? 'active' : ''} />
            ))}
            <div className="pro-caption">
              <strong>{reasons[active].title}</strong>
              <Link to="/contact" className="btn btn-primary rounded-pill px-4">Get a Quote</Link>
            </div>
          </div>

          <div className="pro-list">
            {reasons.map(({ icon, title, text }, i) => (
              <div className="pro-row" key={title}>
                <button type="button" aria-pressed={i === active}
                  className={`pro-item${i === active ? ' active' : ''}`}
                  onClick={() => setActive(i)} onMouseEnter={() => setActive(i)}>
                  <i className={`fa ${icon}`}></i>
                  <span>
                    <strong>{title}</strong>
                    <small>{text}</small>
                  </span>
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="pro-stats">
          {stats.map(({ label, ...number }) => (
            <div key={label}>
              <Counter as="strong" {...number} />
              <span>{label}</span>
            </div>
          ))}
          <div>
            <strong>24/7</strong>
            <span>Staff support</span>
          </div>
        </div>
      </div>
    </section>
  )
}