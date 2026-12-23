import { Link, Navigate, useParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import useSlideIn from '../hooks/useSlideIn.js'
import { blogs } from '../data/blogs.js'

const animations = [
  ['.post-image', 'from-left'],
  ['.post-text > *', 'from-bottom'],
  ['.post-side > *', 'from-right'],
]

export default function BlogDetail() {
  const { id } = useParams()
  const blog = blogs.find((b) => b.id === Number(id))
  useSlideIn(animations, id)

  if (!blog) return <Navigate to="/blogs" replace />

  return (
    <>
      <PageHeader title="Blog Details" crumb={null} />
      {/* the key restarts the animation when another post is opened */}
      <div className="container py-5 overflow-hidden" key={blog.id}>
        <div className="row g-5">
          <div className="col-lg-8">
            <img className="img-fluid w-100 mb-4 rounded post-image" src={blog.image} alt={blog.title} />
            <div className="post-text">
              <h6 className="text-secondary text-uppercase">{blog.category}</h6>
              <h1 className="mb-4">{blog.title}</h1>
              {blog.content.map((para) => <p key={para}>{para}</p>)}
              <Link to="/blogs" className="btn btn-primary py-3 px-5 mt-3">Back to Blogs</Link>
            </div>
          </div>

          <div className="col-lg-4 post-side">
            <h4 className="mb-4">Other Posts</h4>
            {blogs.filter((b) => b.id !== blog.id).map((b) => (
              <Link key={b.id} to={`/blogs/${b.id}`} className="d-flex align-items-center mb-3">
                <img src={b.image} alt="" style={{ width: 90, height: 70, objectFit: 'cover' }} />
                <h6 className="ms-3 mb-0">{b.title}</h6>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}