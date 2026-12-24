import { Link } from 'react-router-dom'

const services = ['Local Transportation', 'Interstate Logistics',
  'Warehouse Services', 'International Freight']
const links = [['/about', 'About Us'], ['/contact', 'Contact Us'], ['/service', 'Our Services'],
  ['/feature', 'Features'], ['/team', 'Our Team'], ['/blogs', 'Blogs']]
const legalLinks = [['/privacy-policy', 'Privacy Policy'], ['/terms', 'Terms & Conditions'],
  ['/disclaimer', 'Disclaimer']]
const social = ['twitter', 'facebook-f', 'youtube', 'linkedin-in']

export default function Footer() {
  return (
    <div className="container-fluid bg-dark text-light footer pt-5 wow fadeIn" data-wow-delay="0.1s">
      <div className="container py-5">
        <div className="row g-5">
          <div className="col-lg-3 col-md-6">
            <Link to="/" className="d-inline-block rounded">
              <img
                src="/img/Logos/Logo-1.png"
                alt="Renport Logistics"
                style={{ height: 150, width: 'auto', maxWidth: '100%', objectFit: 'contain' }}
              />
            </Link>
            <div className="d-flex pt-2">
              {/* add your social page URLs here */}
              {social.map((name) => (
                <a key={name} className="btn btn-outline-light btn-social" href="#" aria-label={name}
                  onClick={(e) => e.preventDefault()}>
                  <i className={`fab fa-${name}`}></i>
                </a>
              ))}
            </div>
          </div>

          <div className="col-lg-3 col-md-6">
            <h4 className="text-light mb-4">Contact</h4>
            <p className="mb-2"><i className="fa fa-map-marker-alt me-3"></i>India</p>
            <p className="mb-2"><i className="fa fa-phone-alt me-3"></i>+91 9008411599 / +91 9008209404</p>
            <p className="mb-2"><i className="fa fa-envelope me-3"></i>srivinayakatransport@gmail.com</p>
            <p className="mb-2"><i className="fa fa-globe me-3"></i>www.vinayakalogistics.com</p>
          </div>

          <div className="col-lg-3 col-md-6">
            <h4 className="text-light mb-4">Services</h4>
            {services.map((s) => <Link key={s} className="btn btn-link" to="/service">{s}</Link>)}
          </div>

          <div className="col-lg-3 col-md-6">
            <h4 className="text-light mb-4">Quick Links</h4>
            {links.map(([to, label]) => <Link key={to} className="btn btn-link" to={to}>{label}</Link>)}
          </div>
        </div>
      </div>

      <div className="container">
        <div className="copyright">
          <div className="row">
            <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
              &copy; <Link className="border-bottom" to="/">Renport Logistics</Link>, All Right Reserved.
            </div>
            <div className="col-md-6 text-center text-md-end">
              {legalLinks.map(([to, label]) => (
                <Link key={to} className="text-light ms-3" to={to}>{label}</Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}