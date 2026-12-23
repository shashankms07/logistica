
import PageHeader from '../components/PageHeader.jsx'
<link href="/css/style.css" rel="stylesheet" />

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

export default function ClientsPage() {
    return (
        <>
            <PageHeader title="Our Clients" crumb={null} />

            <section className="container-xxl py-5">
                <div className="container py-4">

                    <div className="text-center mb-5">
                        <h6 className="text-secondary text-uppercase">
                            Our Clients
                        </h6>

                        <h1 className="mb-3">
                            Trusted By Industry Leaders
                        </h1>

                        <p className="text-muted mx-auto" style={{ maxWidth: 700 }}>
                            We are proud to work with leading businesses across
                            different industries, providing dependable transportation
                            and logistics solutions.
                        </p>
                    </div>

                    <div className="row g-4">
                        {clients.map((client, index) => (
                            <div className="col-6 col-md-4 col-lg-3" key={index}>
                                <div className="client-card">

                                    <div className="client-logo">
                                        {client.file ? (
                                            <img
                                                src={encodeURI(`/img/Logos/${client.file}`)}
                                                alt={client.name}
                                                loading="lazy"
                                                onError={(e) => {
                                                    e.currentTarget.style.display = 'none'
                                                }}
                                            />
                                        ) : (
                                            <strong>{client.name}</strong>
                                        )}
                                    </div>

                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </section>
            <section className="clients-cta">
                <div className="container">
                    <div className="row align-items-center">

                        {/* Left Telephone Image */}
                        <div className="col-md-3 text-center">

                        </div>

                        {/* Centre Content */}
                        <div className="col-md-6 text-center">
                            <h2>Become Our Valued Client</h2>

                            <p>
                                Looking for reliable transportation and logistics services?
                                Let's work together.
                            </p>

                            <a href="/contact" className="btn btn-primary py-3 px-5 mt-3">
                                Contact Us
                                <i className="fa fa-arrow-right ms-3"></i>
                            </a>
                        </div>

                        {/* Right Side */}
                        <div className="col-md-3"></div>

                    </div>
                </div>
            </section>
        </>
    )
}
