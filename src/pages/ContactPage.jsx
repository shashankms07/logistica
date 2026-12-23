import PageHeader from '../components/PageHeader.jsx'
import ContactForm from '../components/sections/ContactForm.jsx'

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact Us" crumb={'Contact'} />
      <ContactForm />
    </>
  )
}
