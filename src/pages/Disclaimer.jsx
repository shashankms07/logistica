import PageHeader from '../components/PageHeader.jsx'

const sections = [
  ['General information', 'The content on this website is for general information only. We try to keep it accurate but do not guarantee that it is complete or up to date.'],
  ['Services', 'Service availability, vehicle capacity and delivery times may vary by location and conditions.'],
  ['External links', 'We are not responsible for the content of external websites linked from this site.'],
  ['Names and logos', 'Client names and logos belong to their respective owners.'],
]

export default function Disclaimer() {
  return (
    <>
      <PageHeader title="Disclaimer" crumb={null} />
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