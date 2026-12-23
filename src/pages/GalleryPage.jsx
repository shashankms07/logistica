import { useEffect, useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import useSlideIn from '../hooks/useSlideIn.js'

const photos = [
  { src: '/img/carousel-1.jpg', title: 'Cargo Shipping', category: 'Freight' },
  { src: '/img/carousel-2.jpg', title: 'Our Truck Fleet', category: 'Fleet' },
  { src: '/img/about.jpg', title: 'Warehouse Operations', category: 'Warehouse' },
  { src: '/img/feature.jpg', title: 'Cargo Loading', category: 'Operations' },
  { src: '/img/service-1.jpg', title: 'Air Freight Services', category: 'Freight' },
  { src: '/img/service-2.jpg', title: 'Sea Freight Services', category: 'Freight' },
  { src: '/img/service-3.jpg', title: 'Road Transportation', category: 'Fleet' },
  { src: '/img/service-6.jpg', title: 'Forklift Operations', category: 'Operations' },
]

const videos = [
  { title: 'Logistics & Transportation Operations', category: 'Operations', videoId: 'M7lc1UVf-VE' },
  { title: 'Modern Warehouse Management', category: 'Warehouse', videoId: 'ScMzIvxBSi4' },
  { title: 'Cargo Transportation Services', category: 'Freight', videoId: 'ysz5S6PUM-U' },
]

const categories = ['All', 'Fleet', 'Warehouse', 'Freight', 'Operations']

const animations = [
  ['.rl-gallery-heading > *', 'from-bottom'],
  ['.rl-gallery-tabs', 'from-left'],
  ['.rl-gallery-filters', 'from-right'],
  ['.rl-gallery-section .row > div', 'from-bottom'],
]

export default function GalleryPage() {
  const [filter, setFilter] = useState('All')
  const [activeTab, setActiveTab] = useState('Photos')
  const [selected, setSelected] = useState(null)
  const [selectedVideo, setSelectedVideo] = useState(null)

  // runs again when the tab or filter changes
  useSlideIn(animations, activeTab + filter)

  const visiblePhotos = photos.filter((p) => filter === 'All' || p.category === filter)
  const visibleVideos = videos.filter((v) => filter === 'All' || v.category === filter)

  const close = () => {
    setSelected(null)
    setSelectedVideo(null)
  }

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = selected || selectedVideo ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [selected, selectedVideo])

  return (
    <>
      <PageHeader title="Photo & Video Gallery" crumb={null} />

      <section className="rl-gallery-section">
        <div className="container">
          <div className="rl-gallery-heading">
            <span className="rl-gallery-subtitle">OUR GALLERY</span>
            <h2>Explore Our Logistics Operations</h2>
            <p>
              Take a closer look at our fleet, warehouse facilities,
              cargo handling and transportation operations.
            </p>
          </div>

          <div className="rl-gallery-tabs">
            {[['Photos', 'fa-image', 'Photo Gallery'], ['Videos', 'fa-video', 'Video Gallery']].map(
              ([tab, icon, label]) => (
                <button
                  type="button"
                  key={tab}
                  className={activeTab === tab ? 'active' : ''}
                  onClick={() => {
                    setActiveTab(tab)
                    setFilter('All')
                  }}
                >
                  <i className={`fa ${icon}`} /> {label}
                </button>
              )
            )}
          </div>

          <div className="rl-gallery-filters">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                className={filter === category ? 'active' : ''}
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {activeTab === 'Photos' && (
            <div className="row g-4" key={`photos-${filter}`}>
              {visiblePhotos.map((photo) => (
                <div className="col-sm-6 col-lg-4" key={photo.src}>
                  <button type="button" className="rl-gallery-card" onClick={() => setSelected(photo)}>
                    <div className="rl-gallery-image">
                      <img src={photo.src} alt={photo.title} />
                      <div className="rl-gallery-overlay">
                        <span className="rl-gallery-zoom">+</span>
                      </div>
                    </div>
                    <div className="rl-gallery-caption">
                      <span>{photo.category}</span>
                      <h4>{photo.title}</h4>
                    </div>
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'Videos' && (
            <div className="row g-4" key={`videos-${filter}`}>
              {visibleVideos.map((video) => (
                <div className="col-sm-6 col-lg-4" key={video.videoId}>
                  <button type="button" className="rl-video-card" onClick={() => setSelectedVideo(video)}>
                    <div className="rl-video-thumbnail">
                      <img
                        src={`https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`}
                        alt={video.title}
                      />
                      <span className="rl-video-play">
                        <i className="fa fa-play" />
                      </span>
                    </div>
                    <div className="rl-video-caption">
                      <span>{video.category}</span>
                      <h4>{video.title}</h4>
                    </div>
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'Photos' && visiblePhotos.length === 0 && (
            <p className="rl-gallery-empty">No photos found.</p>
          )}
          {activeTab === 'Videos' && visibleVideos.length === 0 && (
            <p className="rl-gallery-empty">No videos found.</p>
          )}
        </div>
      </section>

      {(selected || selectedVideo) && (
        <div className="rl-gallery-lightbox" onClick={close}>
          <button type="button" className="rl-lightbox-close" onClick={close} aria-label="Close">
            &times;
          </button>

          {selected ? (
            <img src={selected.src} alt={selected.title} onClick={(e) => e.stopPropagation()} />
          ) : (
            <div className="rl-video-player" onClick={(e) => e.stopPropagation()}>
              <iframe
                src={`https://www.youtube.com/embed/${selectedVideo.videoId}?autoplay=1`}
                title={selectedVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          )}

          <h4>{(selected || selectedVideo).title}</h4>
        </div>
      )}
    </>
  )
}