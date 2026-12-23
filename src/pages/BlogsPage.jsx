import PageHeader from '../components/PageHeader.jsx'
import BlogCard from '../components/sections/BlogCard.jsx'
import { blogs } from '../data/blogs.js'

export default function BlogsPage() {
  return (
    <>
      <PageHeader title="Blogs" crumb={null} />
      <div className="container py-5">
        <div className="row g-4">
          {blogs.map((blog) => (
            <BlogCard key={blog.id} {...blog} />
          ))}
        </div>
      </div>
    </>
  )
}