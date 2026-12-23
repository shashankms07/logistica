import { useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'

const testimonials = [
  { img: 'testimonial-1.jpg', name: 'Toyota Tsusho India Pvt Ltd.', text: 'Renport Logistics has been a reliable logistics partner for our consignment transportation needs across India.' },
  { img: 'testimonial-2.jpg', name: 'Hindustan Coca-Cola Beverages', text: 'Their GPS tracking and 24/7 support ensure our shipments are always on time and accounted for.' },
  { img: 'testimonial-3.jpg', name: 'Ford Motors India Pvt Ltd.', text: 'We trust SVT for the safe transport of our delicate equipment — their specialized training makes all the difference.' },
  { img: 'testimonial-4.jpg', name: 'TATA Johnson Controls Automotive Ltd.', text: 'A dependable partner for all our transportation requirements across India.' },
]

export default function Testimonials() {
  const [swiper, setSwiper] = useState(null)
  const [active, setActive] = useState(0)

  return (
    <div className="container-xxl py-5 wow fadeInUp" data-wow-delay="0.1s">
      <div className="container py-5">
        <div className="text-center">
          <h6 className="text-secondary text-uppercase">Our Clients</h6>
          <h1 className="mb-0">Trusted By Industry Leaders!</h1>
        </div>
        <div className="testimonial-carousel">
          {/* the list is doubled so Swiper has enough slides to loop with 3 in view */}
          <Swiper loop centeredSlides speed={1000} slideActiveClass="center" onSwiper={setSwiper}
            onSlideChange={(s) => setActive(s.realIndex % testimonials.length)}
            breakpoints={{ 768: { slidesPerView: 2 }, 992: { slidesPerView: 3 } }}>
            {[...testimonials, ...testimonials].map(({ img, name, text }, i) => (
              <SwiperSlide className="owl-item" key={i}>
                <div className="testimonial-item p-4 my-5">
                  <i className="fa fa-quote-right fa-3x text-light position-absolute top-0 end-0 mt-n3 me-4"></i>
                  <div className="d-flex align-items-end mb-4">
                    <img className="img-fluid flex-shrink-0" src={`/img/${img}`} alt={name} style={{ width: 80, height: 80 }} />
                    <div className="ms-4">
                      <h5 className="mb-1">{name}</h5>
                      <p className="m-0">Client</p>
                    </div>
                  </div>
                  <p className="mb-0">{text}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="owl-dots">
            {testimonials.map(({ name }, i) => (
              <button type="button" key={name} aria-label={`Show testimonial ${i + 1}`}
                className={`owl-dot p-0${i === active ? ' active' : ''}`} onClick={() => swiper?.slideToLoop(i)} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
