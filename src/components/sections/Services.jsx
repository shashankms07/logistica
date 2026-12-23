import { Link } from 'react-router-dom'
import { services } from '../../data/services.js'

export default function Services() {
  return (
    <div className="container-xxl py-5">
      <div className="container py-5">
        <div className="text-center">
          <h6 className="text-secondary text-uppercase">Our Services</h6>
          <h1 className="mb-5">Explore Our Services</h1>
        </div>
        <div className="row g-4">
          {services.map(({ slug, image, title, text }) => (
            <div className="col-md-6 col-lg-3" key={slug}>
              <div className="service-item p-4 h-100">
                <div className="overflow-hidden mb-4">
                  <img className="img-fluid w-100" src={image} alt={title}
                    style={{ height: 160, objectFit: 'cover' }} />
                </div>
                <h4 className="mb-3">{title}</h4>
                <p>{text}</p>
                <Link className="btn-slide mt-2" to={`/service/${slug}`}>
                  <i className="fa fa-arrow-right"></i>
                  <span>Read More</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}