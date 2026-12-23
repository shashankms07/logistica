import { Link } from 'react-router-dom'

const services = [
  {
    image: '/img/service-1.jpg',
    title: 'Local Transportation',
    text: 'Pickup and delivery of goods within the city and nearby areas.',
  },
  {
    image: '/img/service-2.jpg',
    title: 'Interstate Logistics',
    text: 'Transportation of consignments between states across India.',
  },
  {
    image: '/img/service-3.jpg',
    title: 'Warehouse Services',
    text: 'Storage, order picking and distribution to keep your stock organised.',
  },
  {
    image: '/img/service-4.jpg',
    title: 'International Freight',
    text: 'Air and sea freight with customs documentation support.',
  },
]

export default function Services({ linkTo = '/service' }) {
  return (
    <div className="container-xxl py-5">
      <div className="container py-5">
        <div className="text-center">
          <h6 className="text-secondary text-uppercase">Our Services</h6>
          <h1 className="mb-5">Explore Our Services</h1>
        </div>
        <div className="row g-4">
          {services.map(({ image, title, text }) => (
            <div className="col-md-6 col-lg-3" key={title}>
              <div className="service-item p-4 h-100">
                <div className="overflow-hidden mb-4">
                  <img className="img-fluid w-100" src={image} alt={title} />
                </div>
                <h4 className="mb-3">{title}</h4>
                <p>{text}</p>
                <Link className="btn-slide mt-2" to={linkTo}>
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