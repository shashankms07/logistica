import { Link, useLocation } from 'react-router-dom'

// one banner image per page: change the file name here
const banners = {
  about: '/img/Banners/About.png',
  service: '/img/Banners/Services.png',
  feature: '/img/feature.jpg',
  branches: '/img/Banners/Branches.png',
  team: '/img/Banners/our-team.png',
  contact: '/img/Banners/contact-us.png',
  blogs: '/img/Banners/blogs.jpg',
  gallery: '/img/Banners/gallery.jpg',
  clients: '/img/Banners/clients.png',
  'privacy-policy': '/img/carousel-1.jpg',
  terms: '/img/carousel-1.jpg',
  disclaimer: '/img/carousel-1.jpg',
}

export default function PageHeader({ title, crumb = title, banner }) {
  const { pathname } = useLocation()
  const image = banner || banners[pathname.split('/')[1]] || '/img/carousel-1.jpg'

  return (
    <div
      className="container-fluid page-header py-5"
      style={{
        marginBottom: '2rem',
        backgroundImage: `linear-gradient(rgba(6, 3, 21, .6), rgba(6, 3, 21, .6)), url("${image}")`,
      }}
    >
      <div className="container py-5">
        <h1 className="display-3 text-white mb-3 animated slideInDown">{title}</h1>
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><Link className="text-white" to="/">Home</Link></li>
            {crumb && <li className="breadcrumb-item text-white">Company</li>}
            <li className="breadcrumb-item text-white active" aria-current="page">{crumb || title}</li>
          </ol>
        </nav>
      </div>
    </div>
  )
}