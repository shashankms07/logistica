import PageHeader from '../components/PageHeader.jsx'
import ContactForm from '../components/sections/ContactForm.jsx'
import useSlideIn from '../hooks/useSlideIn.js'

const animations = [
  ['.contact-form > h6, .contact-form > h1, .contact-form > p', 'from-left'],
  ['.contact-form form .col-md-6, .contact-form form .col-12', 'from-bottom'],
]

export default function ContactPage() {
  useSlideIn(animations)

  return (
    <>
      <PageHeader title="Contact Us" crumb="Contact" />
      <ContactForm />
    </>
  )
}