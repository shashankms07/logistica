import { Link } from 'react-router-dom'

export default function Fleet() {
  return (
    <div className="container-xxl py-5">
        <div className="container py-5">
            <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
                <h6 className="text-secondary text-uppercase">Vehicle Details</h6>
                <h1 className="mb-5">Our Fleet Capacity</h1>
            </div>
            <div className="row g-4">
                <div className="col-md-6 col-lg-3 wow fadeInUp" data-wow-delay="0.3s">
                    <div className="price-item">
                        <div className="border-bottom p-4 mb-4">
                            <h5 className="text-primary mb-1">20 ft. Container</h5>
                            <h1 className="display-5 mb-0">
                                <small className="align-top" style={{ fontSize: '22px', lineHeight: '45px' }}>6.5</small>
                                Ton<small className="align-bottom" style={{ fontSize: '16px', lineHeight: '40px' }}>
                                    Capacity</small>
                            </h1>
                        </div>
                        <div className="p-4 pt-0">
                            <p><i className="fa fa-check text-success me-3"></i>Back & Side Doors</p>
                            <p><i className="fa fa-check text-success me-3"></i>Good Condition Fleet</p>
                            <p><i className="fa fa-check text-success me-3"></i>GPS Equipped</p>
                            <p><i className="fa fa-check text-success me-3"></i>24/7 Support</p>
                            <p><i className="fa fa-check text-success me-3"></i>Pan-India Transport</p>
                            <Link className="btn-slide mt-2" to="/contact"><i className="fa fa-arrow-right"></i><span>Book
                                    Now</span></Link>
                        </div>
                    </div>
                </div>
                <div className="col-md-6 col-lg-3 wow fadeInUp" data-wow-delay="0.5s">
                    <div className="price-item">
                        <div className="border-bottom p-4 mb-4">
                            <h5 className="text-primary mb-1">24 ft. Container</h5>
                            <h1 className="display-5 mb-0">
                                <small className="align-top" style={{ fontSize: '22px', lineHeight: '45px' }}>8-9</small>
                                Ton<small className="align-bottom" style={{ fontSize: '16px', lineHeight: '40px' }}>
                                    Capacity</small>
                            </h1>
                        </div>
                        <div className="p-4 pt-0">
                            <p><i className="fa fa-check text-success me-3"></i>Back & Side Doors</p>
                            <p><i className="fa fa-check text-success me-3"></i>Good Condition Fleet</p>
                            <p><i className="fa fa-check text-success me-3"></i>GPS Equipped</p>
                            <p><i className="fa fa-check text-success me-3"></i>24/7 Support</p>
                            <p><i className="fa fa-check text-success me-3"></i>Pan-India Transport</p>
                            <Link className="btn-slide mt-2" to="/contact"><i className="fa fa-arrow-right"></i><span>Book
                                    Now</span></Link>
                        </div>
                    </div>
                </div>
                <div className="col-md-6 col-lg-3 wow fadeInUp" data-wow-delay="0.7s">
                    <div className="price-item">
                        <div className="border-bottom p-4 mb-4">
                            <h5 className="text-primary mb-1">32 ft. Container</h5>
                            <h1 className="display-5 mb-0">
                                <small className="align-top" style={{ fontSize: '22px', lineHeight: '45px' }}>7.5</small>
                                Ton<small className="align-bottom" style={{ fontSize: '16px', lineHeight: '40px' }}>
                                    Capacity</small>
                            </h1>
                        </div>
                        <div className="p-4 pt-0">
                            <p><i className="fa fa-check text-success me-3"></i>Back & Side Doors</p>
                            <p><i className="fa fa-check text-success me-3"></i>Good Condition Fleet</p>
                            <p><i className="fa fa-check text-success me-3"></i>GPS Equipped</p>
                            <p><i className="fa fa-check text-success me-3"></i>24/7 Support</p>
                            <p><i className="fa fa-check text-success me-3"></i>Pan-India Transport</p>
                            <Link className="btn-slide mt-2" to="/contact"><i className="fa fa-arrow-right"></i><span>Book
                                    Now</span></Link>
                        </div>
                    </div>
                </div>
                <div className="col-md-6 col-lg-3 wow fadeInUp" data-wow-delay="0.9s">
                    <div className="price-item">
                        <div className="border-bottom p-4 mb-4">
                            <h5 className="text-primary mb-1">24/32 ft. Container</h5>
                            <h1 className="display-5 mb-0">
                                <small className="align-top" style={{ fontSize: '22px', lineHeight: '45px' }}>17</small>
                                Ton<small className="align-bottom" style={{ fontSize: '16px', lineHeight: '40px' }}>
                                    Capacity</small>
                            </h1>
                        </div>
                        <div className="p-4 pt-0">
                            <p><i className="fa fa-check text-success me-3"></i>Side Doors</p>
                            <p><i className="fa fa-check text-success me-3"></i>Good Condition Fleet</p>
                            <p><i className="fa fa-check text-success me-3"></i>GPS Equipped</p>
                            <p><i className="fa fa-check text-success me-3"></i>24/7 Support</p>
                            <p><i className="fa fa-check text-success me-3"></i>Pan-India Transport</p>
                            <Link className="btn-slide mt-2" to="/contact"><i className="fa fa-arrow-right"></i><span>Book
                                    Now</span></Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}
