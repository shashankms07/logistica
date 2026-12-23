// add photos to public/img/team/ and fill in each photo path, e.g. '/img/team/founder.jpg'
const leaders = [
  { role: 'Founder', name: '[Name]', expertise: '[Experience and expertise]', photo: '' },
  { role: 'Promoter', name: '[Name]', expertise: '[Experience and expertise]', photo: '' },
  { role: 'Director', name: '[Name]', expertise: '[Experience and expertise]', photo: '' },
  { role: 'Operations Manager', name: '[Name]', expertise: '[Experience and expertise]', photo: '' },
]

export default function Leadership() {
  return (
    <section className="ab-section ab-soft">
      <div className="container">
        <div className="text-center mb-5">
          <span className="ab-eyebrow">Our People</span>
          <h2 className="ab-title">Leadership and Management</h2>
        </div>
        <div className="row g-4">
          {leaders.map(({ role, name, expertise, photo }) => (
            <div className="col-sm-6 col-lg-3" key={role}>
              <div className="ab-person">
                {photo ? <img src={photo} alt={name} /> : <i className="fa fa-user"></i>}
                <div className="ab-person-info">
                  <span>{role}</span>
                  <h5>{name}</h5>
                  <p>{expertise}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}