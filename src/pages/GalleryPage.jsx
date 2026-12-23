
import { useEffect, useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
<link href="/css/style.css" rel="stylesheet" />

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
  {
    title: 'Logistics & Transportation Operations',
    category: 'Operations',
    videoId: 'M7lc1UVf-VE',
  },
  {
    title: 'Modern Warehouse Management',
    category: 'Warehouse',
    videoId: 'ScMzIvxBSi4',
  },
  {
    title: 'Cargo Transportation Services',
    category: 'Freight',
    videoId: 'ysz5S6PUM-U',
  },
]

const categories = ['All', 'Fleet', 'Warehouse', 'Freight', 'Operations']

export default function GalleryPage() {
  const [filter, setFilter] = useState('All')
  const [activeTab, setActiveTab] = useState('Photos')
  const [selected, setSelected] = useState(null)
  const [selectedVideo, setSelectedVideo] = useState(null)

  const visiblePhotos = photos.filter(
    (p) => filter === 'All' || p.category === filter
  )

  const visibleVideos = videos.filter(
    (v) => filter === 'All' || v.category === filter
  )

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setSelected(null)
        setSelectedVideo(null)
      }
    }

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

          {/* PHOTO / VIDEO TABS */}
          <div className="rl-gallery-tabs">
            <button
              className={activeTab === 'Photos' ? 'active' : ''}
              onClick={() => {
                setActiveTab('Photos')
                setFilter('All')
              }}
            >
              <i className="fa fa-image" /> Photo Gallery
            </button>

            <button
              className={activeTab === 'Videos' ? 'active' : ''}
              onClick={() => {
                setActiveTab('Videos')
                setFilter('All')
              }}
            >
              <i className="fa fa-video" /> Video Gallery
            </button>
          </div>

          {/* CATEGORY FILTER */}
          <div className="rl-gallery-filters">
            {categories.map((category) => (
              <button
                key={category}
                className={filter === category ? 'active' : ''}
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* PHOTO GALLERY */}
          {activeTab === 'Photos' && (
            <div className="row g-4">
              {visiblePhotos.map((photo) => (
                <div className="col-sm-6 col-lg-4" key={photo.src}>
                  <button
                    type="button"
                    className="rl-gallery-card"
                    onClick={() => setSelected(photo)}
                  >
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

          {/* VIDEO GALLERY */}
          {activeTab === 'Videos' && (
            <div className="row g-4">
              {visibleVideos.map((video) => (
                <div className="col-sm-6 col-lg-4" key={video.videoId}>
                  <button
                    type="button"
                    className="rl-video-card"
                    onClick={() => setSelectedVideo(video)}
                  >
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

          {/* EMPTY STATE */}
          {activeTab === 'Photos' && visiblePhotos.length === 0 && (
            <p className="rl-gallery-empty">No photos found.</p>
          )}

          {activeTab === 'Videos' && visibleVideos.length === 0 && (
            <p className="rl-gallery-empty">No videos found.</p>
          )}

        </div>
      </section>

      {/* PHOTO LIGHTBOX */}
      {selected && (
        <div
          className="rl-gallery-lightbox"
          onClick={() => setSelected(null)}
        >
          <button
            type="button"
            className="rl-lightbox-close"
            onClick={() => setSelected(null)}
            aria-label="Close"
          >
            &times;
          </button>

          <img
            src={selected.src}
            alt={selected.title}
            onClick={(e) => e.stopPropagation()}
          />

          <h4>{selected.title}</h4>
        </div>
      )}

      {/* YOUTUBE VIDEO PLAYER */}
      {selectedVideo && (
        <div
          className="rl-gallery-lightbox"
          onClick={() => setSelectedVideo(null)}
        >
          <button
            type="button"
            className="rl-lightbox-close"
            onClick={() => setSelectedVideo(null)}
            aria-label="Close"
          >
            &times;
          </button>

          <div
            className="rl-video-player"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={`https://www.youtube.com/embed/${selectedVideo.videoId}?autoplay=1`}
              title={selectedVideo.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          <h4>{selectedVideo.title}</h4>
        </div>
      )}
    </>
  )
}
