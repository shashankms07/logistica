
<link href="/css/style.css" rel="stylesheet" />

import { Link } from 'react-router-dom'
import Counter from '../Counter.jsx'

const features = [
  { icon: 'fa-map-marker-alt', title: 'Live GPS tracking', text: 'Know where your vehicle is while it is on the move.' },
  { icon: 'fa-shield-alt', title: 'Trained staff', text: 'Specialised training for the safe transport of delicate equipment.' },
  { icon: 'fa-headset', title: '24/7 support', text: 'Our team is available for your queries at any time.' },
]

function Stat({ end, label, className = '' }) {
  return (
    <div className={`bento-card bento-stat ${className}`}>
      <div className="bento-number">
        <Counter className="m-0" end={end} />
        <span>+</span>
      </div>
      <p>{label}</p>
    </div>
  )
}

export default function Facts() {
  return (
    <section className="bento">
      <div className="container">
        <div className="bento-head">
          <div>
            <span className="bento-eyebrow">Why Choose Us</span>
            <h2>Built to move your business forward</h2>
          </div>
          <div>
            <p>From tracking every vehicle to handling sensitive cargo, we manage your shipments with care.</p>
            <Link to="/contact" className="btn btn-primary rounded-pill py-3 px-5">Get a Quote</Link>
          </div>
        </div>

        <div className="bento-grid">
          <div className="bento-card bento-photo">
            <img src="/img/carousel-2.jpg" alt="Our fleet of trucks" />
            <div>
              <h3>Pan-India transportation</h3>
              <p>Trusted since 1991</p>
            </div>
          </div>

          <Stat end={230} label="Own fleets" className="bento-red" />
          <Stat end={10} label="Years of service" />
          <Stat end={16} label="Major clients" />

          <a href="tel:+919008411599" className="bento-card bento-call">
            <i className="fa fa-phone-alt"></i>
            <p>Call for any query</p>
            <h4>+91 9008411599</h4>
          </a>

          {features.map(({ icon, title, text }) => (
            <div className="bento-card bento-feature" key={title}>
              <i className={`fa ${icon}`}></i>
              <h5>{title}</h5>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}