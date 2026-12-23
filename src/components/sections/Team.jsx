export const teamMembers = [
  { img: 'team-1.jpg', name: 'Full Name', role: 'Designation' },
  { img: 'team-2.jpg', name: 'Full Name', role: 'Designation' },
  { img: 'team-3.jpg', name: 'Full Name', role: 'Designation' },
  { img: 'team-4.jpg', name: 'Full Name', role: 'Designation' },
  { img: 'team-2.jpg', name: 'Full Name', role: 'Designation' },
  { img: 'team-3.jpg', name: 'Full Name', role: 'Designation' },
  { img: 'team-4.jpg', name: 'Full Name', role: 'Designation' },
  { img: 'team-1.jpg', name: 'Full Name', role: 'Designation' },
]

export default function Team({ members = teamMembers }) {
  return (
    <div className="container-xxl py-5">
      <div className="container py-5">
        <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
          <h6 className="text-secondary text-uppercase">Our Team</h6>
          <h1 className="mb-5">Expert Team Members</h1>
        </div>
        <div className="row g-4">
          {members.map(({ img, name, role }, i) => (
            <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay={`${0.3 + (i % 4) * 0.2}s`} key={i}>
              <div className="team-item p-4">
                <div className="overflow-hidden mb-4">
                  <img className="img-fluid" src={`/img/${img}`} alt={name} />
                </div>
                <h5 className="mb-0">{name}</h5>
                <p>{role}</p>
                <div className="btn-slide mt-1">
                  <i className="fa fa-share"></i>
                  <span>
                    {['facebook-f', 'twitter', 'instagram'].map((icon) => (
                      <a key={icon} href="#" aria-label={icon} onClick={(e) => e.preventDefault()}>
                        <i className={`fab fa-${icon}`}></i>
                      </a>
                    ))}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
