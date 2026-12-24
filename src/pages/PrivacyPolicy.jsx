import PageHeader from '../components/PageHeader.jsx'

const sections = [
  ['Information we collect', 'We collect the details you send us, such as your name, mobile number, email address and shipment information.'],
  ['How we use it', 'We use your details to reply to enquiries, prepare quotes, arrange transport and give you shipment updates.'],
  ['Sharing', 'We do not sell your personal information. We share it only when needed to provide our services or when the law requires it.'],
  ['Third-party services', 'This website uses or links to services such as WhatsApp, Google Maps, Google Fonts and YouTube. These have their own privacy policies.'],
  ['Data retention and security', 'We keep your information only as long as needed for business or legal purposes and take reasonable steps to protect it.'],
  ['Your choices', 'You can ask us to view, correct or delete your personal information by contacting us.'],
]

export default function PrivacyPolicy() {
  return (
    <>
      <PageHeader title="Privacy Policy" crumb={null} />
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