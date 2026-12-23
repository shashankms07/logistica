const journey = [
  { year: '1991', title: 'Company founded', text: 'We began with vehicle body building.' },
  { year: '2003', title: 'Entered transportation', text: 'We expanded into the transport industry.' },
  { year: 'Today', title: 'Pan-India operations', text: '230+ own vehicles and 16 major clients.' },
]

const awards = [
  { icon: 'fa-certificate', title: 'Certifications', text: '[Certificate name and year]' },
  { icon: 'fa-trophy', title: 'Awards', text: '[Award name, given by, year]' },
  { icon: 'fa-star', title: 'Recognitions', text: '[Recognition name and year]' },
]

export default function Achievements() {
  return (
    <section className="ab-section">
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-6">
            <span className="ab-eyebrow">Business Experience</span>
            <h2 className="ab-title">Our journey</h2>
            <ul className="ab-timeline">
              {journey.map(({ year, title, text }) => (
                <li key={year}>
                  <strong>{year}</strong>
                  <h5>{title}</h5>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-lg-6">
            <span className="ab-eyebrow">Achievements</span>
            <h2 className="ab-title">Certifications and awards</h2>
            {awards.map(({ icon, title, text }) => (
              <div className="ab-award" key={title}>
                <i className={`fa ${icon}`}></i>
                <div>
                  <h5>{title}</h5>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}