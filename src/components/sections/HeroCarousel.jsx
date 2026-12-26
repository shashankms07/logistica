import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

const slides = [
  {
    image: '/img/Banners/Banner-1.png',
    tag: 'Road Transportation',
    title: 'Your freight, moving on schedule',
    text: 'Full truckload and part-load transport, planned around your pickup and delivery times.',
    button: 'Get a road quote',
  },
  {
    image: '/img/Banners/Banner-2.png',
    tag: 'Warehousing and Distribution',
    title: 'Stored safely. Dispatched accurately.',
    text: 'Warehousing, order picking and distribution that keep your stock organised and on its way.',
    button: 'Plan your storage',
  },
  {
    image: '/img/Banners/Banner-3.png',
    tag: 'International Freight and Cargo',
    title: 'Your cargo, across borders',
    text: 'Air and sea freight with customs documentation support, from origin to destination.',
    button: 'Request a freight quote',
  },
]

export default function HeroCarousel() {
  const [swiper, setSwiper] = useState(null)

  return (
    <div className="container-fluid p-0">
      <div className="header-carousel position-relative mb-5">
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop
          speed={1500}
          onSwiper={setSwiper}
        >
          {slides.map(({ image, tag, title, text, button }) => (
            <SwiperSlide className="owl-carousel-item" key={image}>
              <img className="img-fluid" src={image} alt={tag} />
              <div
                className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center"
                style={{ background: 'rgba(6, 3, 21, .5)' }}
              >
                <div className="container">
                  <div className="row justify-content-start">
                    <div className="col-10 col-lg-8">
                      <h5 className="text-white text-uppercase mb-3 animated slideInDown">{tag}</h5>
                      <h1 className="display-3 text-white mb-4 animated slideInDown">{title}</h1>
                      <p className="fs-5 fw-medium text-white mb-4 pb-2">{text}</p>
                      <Link to="/contact" className="btn btn-primary py-md-3 px-md-5 animated slideInLeft">
                        {button}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="owl-nav" style={{ zIndex: 2 }}>
          <button type="button" className="owl-prev" aria-label="Previous slide" onClick={() => swiper?.slidePrev()}>
            <i className="bi bi-chevron-left"></i>
          </button>
          <button type="button" className="owl-next" aria-label="Next slide" onClick={() => swiper?.slideNext()}>
            <i className="bi bi-chevron-right"></i>
          </button>
        </div>
      </div>
    </div>
  )
}