import PageHeader from '../components/PageHeader.jsx'
import BlogCard from '../components/sections/BlogCard.jsx'
import useSlideIn from '../hooks/useSlideIn.js'
import { blogs } from '../data/blogs.js'

const animations = [
  ['.blog-list .service-item', 'from-bottom'],
]

export default function BlogsPage() {
  useSlideIn(animations)

  return (
    <>
      <PageHeader title="Blogs" crumb={null} />
      <div className="container py-5 blog-list">
        <div className="row g-4">
          {blogs.map((blog) => (
            <BlogCard key={blog.id} {...blog} />
          ))}
        </div>
      </div>
    </>
  )
}