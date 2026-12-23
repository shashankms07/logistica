export default function Quote() {
  return (
    <div className="container-fluid overflow-hidden px-0 py-5"
        style={{ background: 'linear-gradient(rgba(6, 3, 21, .65), rgba(6, 3, 21, .65)), url(/img/carousel-1.jpg) center center / cover no-repeat', minHeight: '500px' }}>
        <div className="container py-5">
            <div className="row g-5 align-items-center">
                <div className="col-lg-5 wow fadeInUp" data-wow-delay="0.1s">
                    <h6 className="text-secondary text-uppercase mb-3">Get A Quote</h6>
                    <h1 className="mb-4 text-white">Request A Free Quote!</h1>
                    <p className="mb-5 text-white">Get in touch with us for a free quote on your transportation and
                        logistics needs. Our team will get back to you within 24 hours.</p>
                    <div className="d-flex align-items-center">
                        <i className="fa fa-headphones fa-2x flex-shrink-0 bg-primary p-3 text-white"></i>
                        <div className="ps-4">
                            <h6 className="text-white">Call for any query!</h6>
                            <h3 className="text-primary m-0">+91 9008411599</h3>
                        </div>
                    </div>
                </div>
                <div className="col-lg-7">
                    <div className="bg-white p-5 wow fadeIn" data-wow-delay="0.5s" style={{ borderRadius: '8px' }}>
                        <form onSubmit={(e) => e.preventDefault()}>
                            <div className="row g-3">
                                <div className="col-12 col-sm-6">
                                    <input type="text" className="form-control border-0 bg-light" placeholder="Your Name"
                                        style={{ height: '55px' }} />
                                </div>
                                <div className="col-12 col-sm-6">
                                    <input type="email" className="form-control border-0 bg-light" placeholder="Your Email"
                                        style={{ height: '55px' }} />
                                </div>
                                <div className="col-12 col-sm-6">
                                    <input type="text" className="form-control border-0 bg-light" placeholder="Your Mobile"
                                        style={{ height: '55px' }} />
                                </div>
                                <div className="col-12 col-sm-6">
                                    <select defaultValue="" className="form-select border-0 bg-light" style={{ height: '55px' }}>
                                        <option value="">Select A Freight</option>
                                        <option value="1">20 ft. Container (6.5 Ton)</option>
                                        <option value="2">24 ft. Container (8-9 Ton)</option>
                                        <option value="3">32 ft. Container (7.5 Ton)</option>
                                        <option value="4">24/32 ft. Container (17 Ton)</option>
                                    </select>
                                </div>
                                <div className="col-12">
                                    <textarea className="form-control border-0 bg-light" placeholder="Special Note"
                                        rows="4"></textarea>
                                </div>
                                <div className="col-12">
                                    <button className="btn btn-primary w-100 py-3" type="submit">Submit</button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}
