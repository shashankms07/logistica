import { useEffect, useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
<link href="/css/style.css" rel="stylesheet" />


const photos = [
  { src: '/img/carousel-1.jpg', title: 'Cargo shipping', category: 'Freight' },
  { src: '/img/carousel-2.jpg', title: 'Our trucks', category: 'Fleet' },
  { src: '/img/about.jpg', title: 'Package handling', category: 'Warehouse' },
  { src: '/img/feature.jpg', title: 'Loading goods', category: 'Warehouse' },
  { src: '/img/service-1.jpg', title: 'Air freight', category: 'Freight' },
  { src: '/img/service-2.jpg', title: 'Sea freight', category: 'Freight' },
  { src: '/img/service-3.jpg', title: 'Road transport', category: 'Fleet' },
  { src: '/img/service-6.jpg', title: 'Forklift operation', category: 'Warehouse' },
]

const categories = ['All', 'Fleet', 'Warehouse', 'Freight']

export default function GalleryPage() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)

  const visible = photos.filter((p) => filter === 'All' || p.category === filter)

  // close the enlarged photo with the Esc key
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setSelected(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <PageHeader title="Gallery" crumb={null} />

      <div className="container pb-5">
        <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
          {categories.map((c) => (
            <button type="button" key={c} onClick={() => setFilter(c)}
              className={`btn px-4 ${filter === c ? 'btn-primary' : 'btn-outline-primary'}`}>
              {c}
            </button>
          ))}
        </div>

        <div className="row g-3">
          {visible.map((photo) => (
            <div className="col-sm-6 col-lg-3" key={photo.src}>
              <button type="button" className="gallery-item" onClick={() => setSelected(photo)}>
                <img src={photo.src} alt={photo.title} />
                <span>{photo.title}</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {selected && (
        <div className="gallery-popup" onClick={() => setSelected(null)}>
          <button type="button" aria-label="Close">&times;</button>
          <img src={selected.src} alt={selected.title} />
          <p>{selected.title}</p>
        </div>
      )}
    </>
  )
}