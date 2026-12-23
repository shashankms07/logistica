import { FaWhatsapp, FaPhone } from 'react-icons/fa'



const phone = '919008411599'
const message = 'Hello, I would like to know more about your transport services.'

export default function FloatingContact() {
  return (
    <div className="float-contact">

      {/* WhatsApp */}
      <a
        href={`https://wa.me/${phone}?text=${encodeURIComponent(message)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="float-btn float-whatsapp"
        aria-label="Chat on WhatsApp"
      >
        <img src="/img/Logos/whatsapp.png" alt="WhatsApp" />
      </a>

      {/* Direct Call */}
      <a
        href={`tel:+${phone}`}
        className="float-btn float-call"
        aria-label="Call Us"
      >
        <img src="/img/Logos/telephone.png" alt="Call" />
      </a>

    </div>
  )
}
