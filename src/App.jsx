
import { useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'

import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import BackToTop from './components/BackToTop.jsx'
import FloatingContact from './components/FloatingContact.jsx'

import useReveal from './hooks/useReveal.js'

import Home from './pages/Home.jsx'
import AboutPage from './pages/AboutPage.jsx'
import ServicePage from './pages/ServicePage.jsx'
import ServiceDetail from './pages/ServiceDetail.jsx'
import FeaturePage from './pages/FeaturePage.jsx'
import BranchesPage from './pages/BranchesPage.jsx'
import TeamPage from './pages/TeamPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import BlogsPage from './pages/BlogsPage.jsx'
import BlogDetail from './pages/BlogDetail.jsx'
import GalleryPage from './pages/GalleryPage.jsx'
import ClientsPage from './pages/ClientsPage.jsx'


import './app.css'

const pages = [
  ['/', Home, 'Renport Logistics - Logistics & Transportation'],
  ['/about', AboutPage, 'About Us - Renport Logistics'],
  ['/service', ServicePage, 'Services - Renport Logistics'],
  ['/feature', FeaturePage, 'Features - Renport Logistics'],
  ['/branches', BranchesPage, 'Our Branches - Renport Logistics'],
  ['/team', TeamPage, 'Our Team - Renport Logistics'],
  ['/contact', ContactPage, 'Contact Us - Renport Logistics'],
  ['/blogs', BlogsPage, 'Blogs - Renport Logistics'],
  ['/gallery', GalleryPage, 'Gallery - Renport Logistics'],
  ['/clients', ClientsPage, 'Our Clients - Renport Logistics'],
]

export default function App() {
  const { pathname } = useLocation()

  useEffect(() => {
    const page = pages.find(([path]) => path === pathname)

    document.title =
      page?.[2] ??
      'Renport Logistics - Logistics & Transportation'

  }, [pathname])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  useReveal(pathname)

  return (
    <>
      <Navbar />

      <Routes>
        {pages.map(([path, Page]) => (
          <Route
            key={path}
            path={path}
            element={<Page />}
          />
        ))}

        {/* Individual Service Pages */}
        <Route
          path="/service/:slug"
          element={<ServiceDetail />}
        />

        {/* Blog Detail */}
        <Route
          path="/blogs/:id"
          element={<BlogDetail />}
        />

        {/* Not Found */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>

      <Footer />

      <FloatingContact />

      <BackToTop />
    </>
  )
}
