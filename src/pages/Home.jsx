import About from '../components/sections/About.jsx'
import Clients from '../components/sections/Clients.jsx'
import Facts from '../components/sections/Facts.jsx'
import Features from '../components/sections/Features.jsx'
import Fleet from '../components/sections/Fleet.jsx'
import HeroCarousel from '../components/sections/HeroCarousel.jsx'
import Quote from '../components/sections/Quote.jsx'
import Services from '../components/sections/Services.jsx'
import BlogSection from '../components/sections/BlogSection.jsx'
import Testimonials from '../components/sections/Testimonials.jsx'

export default function Home() {
  return (
    <>
      <HeroCarousel />
      <About />
      <Facts />
      <Services />
      <Features />
      <Fleet />
      <Clients />
      <Testimonials />
      <BlogSection />
      <Quote />
    </>
  )
}
