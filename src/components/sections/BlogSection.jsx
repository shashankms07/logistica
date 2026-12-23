import { Link } from 'react-router-dom'
import BlogCard from './BlogCard.jsx'
import { blogs } from '../../data/blogs.js'

export default function BlogSection() {
  return (
    <div className="container-xxl py-5">
      <div className="container py-5">
        <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
          <h6 className="text-secondary text-uppercase">Our Blog</h6>
          <h1 className="mb-5">Latest From Our Blog</h1>
        </div>
        <div className="row g-4">
          {blogs.slice(0, 3).map((blog) => (
            <BlogCard key={blog.id} {...blog} />
          ))}
        </div>
        <div className="text-center mt-5">
          <Link to="/blogs" className="btn btn-primary py-3 px-5">Explore All Blogs</Link>
        </div>
      </div>
    </div>
  )
}