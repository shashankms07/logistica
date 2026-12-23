
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { services } from '../data/services.js'

const menus = {
  Services: [
    ['/service', 'All Services'],
    ...services.map((s) => [`/service/${s.slug}`, s.title]),
  ],

  Company: [
    ['/branches', 'Our Branches'],
    ['/team', 'Our Team'],
    ['/clients', 'Our Clients'],
  ],
}

const navClass = ({ isActive }) =>
  `nav-item nav-link${isActive ? ' active' : ''}`

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [dropdown, setDropdown] = useState(null)
  const [stuck, setStuck] = useState(false)

  const { pathname } = useLocation()

  // Sticky Navbar
  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 300)

    onScroll()

    window.addEventListener('scroll', onScroll)

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menus after navigation
  useEffect(() => {
    setOpen(false)
    setDropdown(null)
  }, [pathname])

  // Dropdown active state
  const isDropdownActive = (label) => {
    return menus[label].some(([to]) => {
      if (to === '/service') {
        return pathname === '/service' ||
          pathname.startsWith('/service/')
      }

      return pathname === to ||
        pathname.startsWith(to + '/')
    })
  }

  // Render Dropdown
  const renderDropdown = (label) => (
    <div className="nav-item dropdown" key={label}>

      <button
        type="button"
        className={`nav-link dropdown-toggle border-0 bg-transparent ${isDropdownActive(label) ? 'active' : ''
          }`}
        aria-expanded={dropdown === label}
        onClick={() =>
          setDropdown(dropdown === label ? null : label)
        }
      >
        {label}
      </button>

      <div
        className={`dropdown-menu fade-up m-0 ${dropdown === label ? 'show' : ''
          }`}
      >
        {menus[label].map(([to, name]) => (
          <NavLink
            key={to}
            to={to}
            className="dropdown-item"
            onClick={() => {
              setDropdown(null)
              setOpen(false)
            }}
          >
            {name}
          </NavLink>
        ))}
      </div>

    </div>
  )

  return (
    <nav
      className="navbar navbar-expand-lg bg-white navbar-light shadow border-top border-5 border-primary sticky-top p-0"
      style={{ top: stuck ? 0 : -100 }}
    >

      {/* LOGO */}
      <Link
        to="/"
        className="navbar-brand bg-white d-flex align-items-center px-3 px-lg-5 me-0"
      >
        <img
          src="/img/Logos/Logo.png"
          alt="Renport Logistics"
          className="site-logo"
        />
      </Link>

      {/* MOBILE TOGGLE */}
      <button
        type="button"
        className="navbar-toggler me-4"
        aria-label="Toggle menu"
        aria-expanded={open}
        onClick={() => {
          setOpen(!open)
          setDropdown(null)
        }}
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      {/* NAVIGATION */}
      <div className={`collapse navbar-collapse${open ? ' show' : ''}`}>

        <div className="navbar-nav ms-auto p-4 p-lg-0">

          <NavLink to="/" className={navClass}>
            Home
          </NavLink>

          <NavLink to="/about" className={navClass}>
            About
          </NavLink>

          {renderDropdown('Services')}

          {renderDropdown('Company')}

          <NavLink to="/blogs" className={navClass}>
            Blogs
          </NavLink>

          <NavLink to="/gallery" className={navClass}>
            Gallery
          </NavLink>

          <NavLink to="/contact" className={navClass}>
            Contact
          </NavLink>

        </div>

        {/* CONTACT NUMBER */}
        <h4 className="m-0 pe-lg-5 d-none d-lg-block">
          <i className="fa fa-headphones text-primary me-3"></i>
          +91 9008411599
        </h4>

      </div>

    </nav>
  )
}
