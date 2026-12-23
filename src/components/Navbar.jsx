import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

const company = [['/branches', 'Our Branches'], ['/team', 'Our Team']]
const navClass = ({ isActive }) => `nav-item nav-link${isActive ? ' active' : ''}`

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [dropdown, setDropdown] = useState(false)
  const [stuck, setStuck] = useState(false)
  const { pathname } = useLocation()

  // the template hides the sticky navbar until the page is scrolled 300px
  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 300)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // close the menus after navigating
  useEffect(() => {
    setOpen(false)
    setDropdown(false)
  }, [pathname])

  // highlight "Company" when one of its pages is open
  const companyActive = company.some(([to]) => to === pathname)

  return (
    <nav
      className="navbar navbar-expand-lg bg-white navbar-light shadow border-top border-5 border-primary sticky-top p-0"
      style={{ top: stuck ? 0 : -100 }}
    >
      <Link to="/" className="navbar-brand bg-white d-flex align-items-center px-4 px-lg-5">
        <img
          src="/img/Logos/Logo.png"
          alt="Renport LogisticsTransport"
          style={{ height: 140, width: 'auto', maxWidth: 220, objectFit: 'contain' }}
        />
      </Link>
      <button type="button" className="navbar-toggler me-4" aria-label="Toggle menu"
        aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className={`collapse navbar-collapse${open ? ' show' : ''}`}>
        <div className="navbar-nav ms-auto p-4 p-lg-0">
          <NavLink to="/" className={navClass}>Home</NavLink>
          <NavLink to="/about" className={navClass}>About</NavLink>
          <NavLink to="/service" className={navClass}>Services</NavLink>

          <div className="nav-item dropdown">
            <a href="#" role="button"
              className={`nav-link dropdown-toggle${companyActive ? ' active' : ''}`}
              aria-expanded={dropdown}
              onClick={(e) => { e.preventDefault(); setDropdown(!dropdown) }}>
              Company
            </a>
            <div className={`dropdown-menu fade-up m-0${dropdown ? ' show' : ''}`}>
              {company.map(([to, label]) => (
                <Link key={to} to={to} className="dropdown-item">{label}</Link>
              ))}
            </div>
          </div>

          <NavLink to="/blogs" className={navClass}>Blogs</NavLink>
          <NavLink to="/gallery" className={navClass}>Gallery</NavLink>
          <NavLink to="/contact" className={navClass}>Contact</NavLink>
        </div>
        <h4 className="m-0 pe-lg-5 d-none d-lg-block">
          <i className="fa fa-headphones text-primary me-3"></i>+91 9008411599
        </h4>
      </div>
    </nav>
  )
}