import { Link } from 'react-router-dom'

export default function About({ buttonTo = '/about', className = '' }) {
  return (
    <div className={`container-fluid overflow-hidden px-lg-0 ${className}`}>
        <div className="container about py-5 px-lg-0">
            <div className="row g-5 mx-lg-0">
                <div className="col-lg-6 ps-lg-0 wow fadeInLeft" data-wow-delay="0.1s" style={{ minHeight: '400px' }}>
                    <div className="position-relative h-100">
                        <img className="position-absolute img-fluid w-100 h-100" src="/img/about.jpg"
                            style={{ objectFit: 'cover' }} alt="" />
                    </div>
                </div>
                <div className="col-lg-6 about-text wow fadeInUp" data-wow-delay="0.3s">
                    <h6 className="text-secondary text-uppercase mb-3">About Us</h6>
                    <h1 className="mb-5">Quick Transport and Logistics Solutions</h1>
                    <p className="mb-5">Over 10 years Renport Logistics has provided a vital link for Indian businesses
                        requiring transportation of consignments & Body building within India. Our company was
                        established in 1991 as Body building and enlarged to transportation industry in 2003 and has
                        ever
                        since been a leading logistics service provider.</p>
                    <div className="row g-4 mb-5">
                        <div className="col-sm-6 wow fadeIn" data-wow-delay="0.5s">
                            <i className="fa fa-globe fa-3x text-primary mb-3"></i>
                            <h5>Pan-India Coverage</h5>
                            <p className="m-0">Transportation all over India with branches in Punjab, Rajasthan, Madhya
                                Pradesh, Gujarat, Mumbai, Mangalore, Bengaluru and more.</p>
                        </div>
                        <div className="col-sm-6 wow fadeIn" data-wow-delay="0.7s">
                            <i className="fa fa-shipping-fast fa-3x text-primary mb-3"></i>
                            <h5>On Time Delivery</h5>
                            <p className="m-0">GPS-equipped vehicles, SMS services of present location of fleet, and 24/7
                                staff support ensure timely delivery.</p>
                        </div>
                    </div>
                    <Link to={buttonTo} className="btn btn-primary py-3 px-5">Explore More</Link>
                </div>
            </div>
        </div>
    </div>
  )
}
