import PageHeader from '../components/PageHeader.jsx'
import Services from '../components/sections/Services.jsx'
import Testimonials from '../components/sections/Testimonials.jsx'

export default function ServicePage() {
  return (
    <>
      <PageHeader title="Services" crumb={'Services'} />
      <Services linkTo="/contact" />
      <Testimonials />
    </>
  )
}
