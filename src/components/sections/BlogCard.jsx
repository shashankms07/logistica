import { Link } from 'react-router-dom'

export default function BlogCard({ id, image, category, title, text }) {
  return (
    <div className="col-md-4 wow fadeInUp" data-wow-delay="0.3s">
      <Link to={`/blogs/${id}`} className="service-item d-block p-4 h-100">
        <div className="overflow-hidden mb-4">
          <img className="img-fluid w-100" src={image} alt={title} />
        </div>
        <h6 className="text-secondary text-uppercase">{category}</h6>
        <h4 className="mb-3">{title}</h4>
        <p className="text-body">{text}</p>
        <span className="text-primary">Read More <i className="fa fa-arrow-right ms-2"></i></span>
      </Link>
    </div>
  )
}