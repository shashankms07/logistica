
import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import useSlideIn from '../hooks/useSlideIn.js'
import { services } from '../data/services.js'
import ContactForm from '../components/sections/ContactForm.jsx'
 <link href="/css/style.css" rel="stylesheet" />

const animations = [
    ['.sv-image', 'from-left'],
    ['.sv-content > *', 'from-right'],
    ['.sv-process-step', 'from-bottom'],
    ['.sv-related .service-item', 'from-bottom'],
]

const INQUIRY_EMAIL = 'your-email@example.com'

export default function ServiceDetail() {
    const { slug } = useParams()
    const service = services.find((s) => s.slug === slug)

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        company: '',
        message: '',
    })

    useSlideIn(animations, slug)

    if (!service) return <Navigate to="/service" replace />

    const relatedServices = services.filter((s) => s.slug !== slug)

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        const subject = `Quotation Inquiry - ${service.title}`

        const body = `
Service: ${service.title}

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Company: ${formData.company}

Requirements:
${formData.message}
        `

        const mailto = `mailto:${INQUIRY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

        window.location.href = mailto
    }

    return (
        <>
            <PageHeader title={service.title} crumb={null} />

            {/* SERVICE DETAILS */}
            <section className="container py-5 overflow-hidden" key={slug}>
                <div className="row g-5 align-items-center">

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

                            <a
                                href="#service-inquiry"
                                className="btn btn-primary py-3 px-5 mt-3"
                            >
                                Get a Quote
                                <i className="fa fa-arrow-right ms-3"></i>
                            </a>

                        </div>
                    </div>
                </div>
            </section>

{/* SERVICE WORKFLOW */}
<section className="sv-process-section">

    <div className="container">

        <div className="sv-process-heading">
            <span>OUR WORKFLOW</span>
            <h2>How We Deliver Excellence</h2>
            <p>
                A seamless process from your first inquiry to successful delivery.
                We focus on reliable transportation and efficient logistics at every step.
            </p>
        </div>

        <div className="sv-process-grid">

            {service.workflow.map((step, index) => {

                const icons = [
                    'fa-ship',
                    'fa-box',
                    'fa-truck',
                    'fa-warehouse',
                    'fa-check-circle'
                ]

                const isTop = index % 2 === 0

                return (
                    <div
                        className={`sv-process-item ${isTop ? 'icon-top' : 'icon-bottom'}`}
                        key={`${service.slug}-${index}`}
                    >

                        {/* TOP ICON */}
                        <div className="sv-process-icon-area">
                            {isTop && (
                                <div className="sv-process-icon">
                                    <i className={`fa ${icons[index % icons.length]}`}></i>
                                </div>
                            )}
                        </div>

                        {/* CONTENT */}
                        <div className="sv-process-content">

                            <h4>{step.title}</h4>

                            <p>{step.description}</p>

                        </div>

                        {/* BOTTOM ICON */}
                        <div className="sv-process-icon-area">
                            {!isTop && (
                                <div className="sv-process-icon">
                                    <i className={`fa ${icons[index % icons.length]}`}></i>
                                </div>
                            )}
                        </div>

                    </div>
                )
            })}

        </div>

    </div>

</section>
{/* SERVICE INQUIRY FORM */}
<section id="service-inquiry" className="sv-inquiry-bg">
    <div className="container">
        <ContactForm />
    </div>
</section>
        
        </>
    )
}
