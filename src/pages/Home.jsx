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
import useSlideIn from '../hooks/useSlideIn.js'

const animations = [
  ['.slide-left', 'from-left'],
  ['.slide-right', 'from-right'],
  ['.slide-up', 'from-bottom'],
]

// slides a whole section in from the given side
function Slide({ from, children }) {
  return (
    <div className="overflow-hidden">
      <div className={`slide-${from}`}>{children}</div>
    </div>
  )
}

export default function Home() {
  useSlideIn(animations)

  return (
    <>
      <HeroCarousel />
      <Slide from="left"><About /></Slide>
      <Slide from="right"><Facts /></Slide>
      <Slide from="up"><Services /></Slide>
      <Slide from="left"><Features /></Slide>
      <Slide from="up"><Fleet /></Slide>
      <Slide from="right"><Clients /></Slide>
      <Slide from="up"><Testimonials /></Slide>
      <Slide from="up"><BlogSection /></Slide>
      <Slide from="up"><Quote /></Slide>
    </>
  )
}