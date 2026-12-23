
import { Link, Navigate, useParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import useSlideIn from '../hooks/useSlideIn.js'
import { services } from '../data/services.js'

const animations = [
    ['.sv-image', 'from-left'],
    ['.sv-content > *', 'from-right'],
    ['.sv-related .service-item', 'from-bottom'],
]

export default function ServiceDetail() {
    const { slug } = useParams()
    const service = services.find((s) => s.slug === slug)

    useSlideIn(animations, slug)

    if (!service) return <Navigate to="/service" replace />

    const relatedServices = services.filter((s) => s.slug !== slug)

    return (
        <>
            <PageHeader title={service.title} crumb={null} />

            {/* SERVICE DETAILS */}
            <div className="container py-5 overflow-hidden" key={slug}>
                <div className="row g-5 align-items-center">

                    {/* LEFT - IMAGE */}
                    <div className="col-lg-6">
                        <img
                            className="sv-image img-fluid w-100 rounded"
                            src={service.image}
                            alt={service.title}
                            style={{
                                height: 430,
                                objectFit: 'cover'
                            }}
                        />
                    </div>

                    {/* RIGHT - CONTENT */}
                    <div className="col-lg-6">
                        <div className="sv-content">
                            <h6 className="text-secondary text-uppercase mb-3">
                                Our Services
                            </h6>

                            <h2 className="mb-4">
                                {service.title}
                            </h2>

                            {service.content.map((para, index) => (
                                <p key={index} className="mb-3">
                                    {para}
                                </p>
                            ))}

                            <Link
                                to="/contact"
                                className="btn btn-primary py-3 px-5 mt-3"
                            >
                                Get a Quote
                                <i className="fa fa-arrow-right ms-3"></i>
                            </Link>
                        </div>
                    </div>

                </div>
            </div>

            {/* RELATED SERVICES */}
            <div className="container-xxl py-5  sv-related">
                <div className="container py-4">

                    <div className="text-center mb-5">
                        <h6 className="text-secondary text-uppercase">
                            Explore More
                        </h6>

                        <h1>Related Services</h1>

                        <p className="text-muted">
                            Discover our other transportation and logistics solutions.
                        </p>
                    </div>

                    <div className="row g-4">

                        {relatedServices.map((s) => (
                            <div className="col-md-6 col-lg-4" key={s.slug}>
                                <div className="service-item bg-white p-4 h-100">

                                    <div className="overflow-hidden mb-4">
                                        <img
                                            src={s.image}
                                            alt={s.title}
                                            className="img-fluid w-100"
                                            style={{
                                                height: 200,
                                                objectFit: 'cover'
                                            }}
                                        />
                                    </div>

                                    <h4 className="mb-3">
                                        {s.title}
                                    </h4>

                                    <p>{s.text}</p>

                                    <Link
                                        to={`/service/${s.slug}`}
                                        className="btn-slide mt-2"
                                    >
                                        <i className="fa fa-arrow-right"></i>
                                        <span>Read More</span>
                                    </Link>

                                </div>
                            </div>
                        ))}

                    </div>
                </div>
            </div>
        </>
    )
}
