// file = exact filename in public/img/Logos (no file: the company name is shown as text)
const clients = [
  { name: 'Toyota Tsusho India Pvt Ltd.', file: 'Toyota Tsusho India Pvt Ltd.png' },
  { name: 'TATA Johnson Controls Automotive Ltd.', file: 'TATA Johnson Controls Automotive Ltd.png' },
  { name: 'A T India Auto Parts Private Ltd.', file: 'A T India Auto Parts Private Ltd..png' },
  { name: 'Fine Components & Tools Pvt Ltd.', file: 'Fine Components & Tools Pvt Ltd-Photoroom.png' },
  { name: 'Dream Bake Pvt Ltd.' },
  { name: 'Hindustan Beverages Pvt Ltd (Coca-Cola)', file: 'Hindustan Beverages Pvt Ltd (Coca-Cola)-Photoroom.png' },
  { name: 'Honda Motors & Scooters India Pvt Ltd.', file: 'Honda Motors & Scooters India Pvt Ltd.-Photoroom.png' },
  { name: 'Yamaha (TTIPL)', file: 'Yamaha (TTIPL)-Photoroom.png' },
  { name: 'AmcoSaft' },
  { name: 'Pyramid Packaging Pvt Ltd.', file: 'Pyramid packaging Pvt Ltd-Photoroom.png' },
  { name: 'Tokai Rubber India Pvt Ltd.', file: 'Tokai Rubber India Pvt Ltd.-Photoroom.png' },
  { name: 'Ford Motors India Pvt Ltd.', file: 'Ford Motors India Pvt Ltd.-Photoroom.png' },
  { name: 'Rock man Industries Ltd.', file: 'Rock man Industries Ltd.-Photoroom.png' },
  { name: 'Nippion Expreses Indian Pvt Ltd.', file: 'Nippion Exprees Indian Pvt Ltd.-Photoroom.png' },
  { name: 'Mahindra Logistics Ltd.', file: 'Mahindra Logistics Ltd.-Photoroom.png' },
  { name: 'Horizon Packers Pvt Ltd.', file: 'Horizon Packers Pvt Ltd.-Photoroom.png' },
]

export default function Clients() {
  return (
    <div className="container-xxl py-5">
      <div className="container py-5">
        <div className="text-center pt-5 wow fadeInUp" data-wow-delay="0.1s">
          <h6 className="text-secondary text-uppercase">Our Clients</h6>
          <h1 className="mb-5">Trusted By Industry Leaders</h1>
        </div>
        <div className="clients-marquee wow fadeInUp" data-wow-delay="0.3s">
          <div className="clients-track">
            {[...clients, ...clients].map(({ name, file }, i) => (
              <div className="client-logo" key={i}>
                {file ? (
                  <img src={encodeURI(`/img/Logos/${file}`)} alt={name} />
                ) : (
                  <strong className="text-center">{name}</strong>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}