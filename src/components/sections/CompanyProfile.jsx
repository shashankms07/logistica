const facts = [
  { value: '1991', label: 'Established' },
  { value: '2003', label: 'Transport since' },
  { value: '230+', label: 'Own vehicles' },
]

const goals = [
  { icon: 'fa-bullseye', title: 'Our Mission', text: "To move our clients' goods safely and on time, using trained staff and reliable vehicles." },
  { icon: 'fa-eye', title: 'Our Vision', text: 'To be a trusted logistics partner for businesses across India.' },
  { icon: 'fa-flag', title: 'Our Objectives', text: 'Deliver on schedule, keep clients informed with GPS tracking and keep our fleet in good condition.' },
]

export default function CompanyProfile() {
  return (
    <>
      <section className="ab-section">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <div className="ab-collage">
                <img className="ab-img-main" src="/img/carousel-2.jpg" alt="Our fleet" />
                <img className="ab-img-small" src="/img/feature.jpg" alt="Our team loading goods" />
              </div>
            </div>
            <div className="col-lg-6">
              <span className="ab-eyebrow">Company Profile</span>
              <h2 className="ab-title">Moving Indian business since 1991</h2>
              <p>
                We started as a vehicle body building company and expanded into transportation in
                2003. Today we provide transportation of consignments and body building for
                businesses within India.
              </p>
              <p>
                Our vehicles are equipped with GPS tracking, our staff are trained to handle
                delicate equipment, and support is available 24/7.
              </p>
              <div className="ab-facts">
                {facts.map(({ value, label }) => (
                  <div key={label}>
                    <strong>{value}</strong>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ab-section ab-dark">
        <div className="container">
          <div className="text-center mb-5">
            <span className="ab-eyebrow">What Drives Us</span>
            <h2 className="ab-title">Mission, Vision and Objectives</h2>
          </div>
          <div className="row g-4">
            {goals.map(({ icon, title, text }, i) => (
              <div className="col-md-4" key={title}>
                <div className="ab-goal">
                  <span className="ab-goal-no">0{i + 1}</span>
                  <i className={`fa ${icon}`}></i>
                  <h4>{title}</h4>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}