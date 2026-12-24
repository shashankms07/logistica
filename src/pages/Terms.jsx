import PageHeader from '../components/PageHeader.jsx'

const sections = [
  ['Use of this website', 'By using this website, you agree to these terms. Do not misuse the site or try to disrupt it.'],
  ['Quotes and bookings', 'A quote is an estimate and not a confirmed booking. A booking is confirmed only when we accept it.'],
  ['Customer responsibilities', 'Customers must give accurate details of goods, pickup and delivery, provide the required documents and not send prohibited items.'],
  ['Charges and payment', 'Charges and payment terms are as stated in your quote, invoice or written agreement.'],
  ['Delivery and liability', 'Delivery times are estimates. Our liability for loss, damage or delay is as set out in the consignment note or written agreement, subject to applicable law.'],
  ['Governing law', 'These terms are governed by the laws of India. Courts in [City] have jurisdiction.'],
]

export default function Terms() {
  return (
    <>
      <PageHeader title="Terms & Conditions" crumb={null} />
      <div className="container pb-5 pt-5" style={{ maxWidth: 1100 }}>
        {sections.map(([heading, text], i) => (
          <div className="mb-4" key={heading}>
            <h4 className="fw-bold">{i + 1}. {heading}</h4>
            <p>{text}</p>
          </div>
        ))}
        <p className="mt-4">
          <strong>Contact us:</strong> +91 9008411599, srivinayakatransport@gmail.com
        </p>
      </div>
    </>
  )
}