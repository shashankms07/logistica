import PageHeader from '../components/PageHeader.jsx'
import Services from '../components/sections/Services.jsx'
import Testimonials from '../components/sections/Testimonials.jsx'
import useSlideIn from '../hooks/useSlideIn.js'

const animations = [
  ['.service-item', 'from-bottom'],
]

export default function ServicePage() {
  useSlideIn(animations)

  return (
    <>
      <PageHeader title="Services" crumb="Services" />
      <Services linkTo="/contact" />
      <Testimonials />
    </>
  )
}