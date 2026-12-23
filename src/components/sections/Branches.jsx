import { useEffect, useRef, useState } from 'react'
import './Branches.css'

const cities = [
  'Punjab',
  'Haryana',
  'Rajasthan',
  'Lucknow',
  'Madhya Pradesh',
  'Bihar',
  'Gujarat',
  'Kolkata',
  'Mumbai',
  'Chhattisgarh',
  'Mangalore',
  'Hyderabad',
  'Bengaluru',
  'Chennai',
]

export default function Branches() {
  const ref = useRef(null)
  const [active, setActive] = useState(null)
  const [tip, setTip] = useState(null)

  // highlight the map state that matches the hovered list button
  useEffect(() => {
    ref.current.querySelectorAll('[data-state]').forEach((el) =>
      el.classList.toggle('active', el.getAttribute('data-state') === active))
  }, [active])

  const showTip = (e) => {
    const name = e.target.closest('[data-state]')?.getAttribute('data-state')
    const rect = e.currentTarget.getBoundingClientRect()
    setTip(name ? { name, x: e.clientX - rect.left, y: e.clientY - rect.top } : null)
  }

  return (
    <div ref={ref} className="container-fluid overflow-hidden py-5 px-lg-0">
        <div className="container py-5 px-lg-0">
            <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
                <h6 className="text-secondary text-uppercase">Our Branches</h6>
                <h1 className="mb-5">Pan-India Presence</h1>
            </div>

            <div className="row g-4 branches-layout">
                <div className="col-lg-7 branches-map-column wow fadeInLeft" data-wow-delay="0.2s">
                    <div className="branches-poster wow fadeInUp" data-wow-delay="0.2s" onMouseMove={showTip} onClick={showTip} onMouseLeave={() => setTip(null)}>
                        <div className="branches-poster-inner">
                            <div className="branches-title-box">
                                <h3>Our Branches</h3>
                            </div>

                            {/* Tooltip */}
                            <div className={`branch-tooltip${tip ? ' show' : ''}`} style={tip ? { left: tip.x, top: tip.y } : undefined}>
{tip?.name}
</div>

                            {/* Detailed India Map SVG */}
                            <svg className="branches-map-svg" viewBox="0 0 1000 620" xmlns="http://www.w3.org/2000/svg"
                                role="img" aria-label="Renport Logistics branches across India">

                                {/* India map cut from the supplied branches image; pins/labels are SVG on top */}
                                <image
                                    href="/img/india-map.png"
                                    x="175" y="15" width="664.7" height="537.0" />
                                <g id="leaders">
                                    <polyline className="leader" points="158,60 190,60 342.9,121.9" />
                                    <polyline className="leader" points="158,140 190,140 292.3,199.0" />
                                    <polyline className="leader" points="158,220 190,220 364.8,262.2" />
                                    <polyline className="leader" points="158,300 190,300 277.4,285.2" />
                                    <polyline className="leader" points="158,380 190,380 280.8,355.4" />
                                    <polyline className="leader" points="158,460 190,460 323.4,448.5" />
                                    <polyline className="leader" points="158,540 190,540 368.2,441.6" />
                                    <polyline className="leader" points="870,60 835,60 368.2,169.1" />
                                    <polyline className="leader" points="870,140 835,140 455.6,200.1" />
                                    <polyline className="leader" points="870,220 835,220 558.0,225.4" />
                                    <polyline className="leader" points="870,300 835,300 624.6,271.4" />
                                    <polyline className="leader" points="870,380 835,380 486.6,291.0" />
                                    <polyline className="leader" points="870,460 835,460 399.2,364.6" />
                                    <polyline className="leader" points="870,540 835,540 436.0,450.8" />
                                </g>
                                <g id="pins">
                                    <g className="pin" data-state="Punjab" transform="translate(342.9 121.9)">
                                        <path d="M0 16C-4 6-11 1-11-6a11 11 0 1 1 22 0C11 1 4 6 0 16Z" />
                                        <circle cx="0" cy="-6" r="4.5" />
                                    </g>
                                    <g className="pin" data-state="Rajasthan" transform="translate(292.3 199.0)">
                                        <path d="M0 16C-4 6-11 1-11-6a11 11 0 1 1 22 0C11 1 4 6 0 16Z" />
                                        <circle cx="0" cy="-6" r="4.5" />
                                    </g>
                                    <g className="pin" data-state="Madhya Pradesh" transform="translate(364.8 262.2)">
                                        <path d="M0 16C-4 6-11 1-11-6a11 11 0 1 1 22 0C11 1 4 6 0 16Z" />
                                        <circle cx="0" cy="-6" r="4.5" />
                                    </g>
                                    <g className="pin" data-state="Gujarat" transform="translate(277.4 285.2)">
                                        <path d="M0 16C-4 6-11 1-11-6a11 11 0 1 1 22 0C11 1 4 6 0 16Z" />
                                        <circle cx="0" cy="-6" r="4.5" />
                                    </g>
                                    <g className="pin" data-state="Mumbai" transform="translate(280.8 355.4)">
                                        <path d="M0 16C-4 6-11 1-11-6a11 11 0 1 1 22 0C11 1 4 6 0 16Z" />
                                        <circle cx="0" cy="-6" r="4.5" />
                                    </g>
                                    <g className="pin" data-state="Mangalore" transform="translate(323.4 448.5)">
                                        <path d="M0 16C-4 6-11 1-11-6a11 11 0 1 1 22 0C11 1 4 6 0 16Z" />
                                        <circle cx="0" cy="-6" r="4.5" />
                                    </g>
                                    <g className="pin" data-state="Bengaluru" transform="translate(368.2 441.6)">
                                        <path d="M0 16C-4 6-11 1-11-6a11 11 0 1 1 22 0C11 1 4 6 0 16Z" />
                                        <circle cx="0" cy="-6" r="4.5" />
                                    </g>
                                    <g className="pin" data-state="Haryana" transform="translate(368.2 169.1)">
                                        <path d="M0 16C-4 6-11 1-11-6a11 11 0 1 1 22 0C11 1 4 6 0 16Z" />
                                        <circle cx="0" cy="-6" r="4.5" />
                                    </g>
                                    <g className="pin" data-state="Lucknow" transform="translate(455.6 200.1)">
                                        <path d="M0 16C-4 6-11 1-11-6a11 11 0 1 1 22 0C11 1 4 6 0 16Z" />
                                        <circle cx="0" cy="-6" r="4.5" />
                                    </g>
                                    <g className="pin" data-state="Bihar" transform="translate(558.0 225.4)">
                                        <path d="M0 16C-4 6-11 1-11-6a11 11 0 1 1 22 0C11 1 4 6 0 16Z" />
                                        <circle cx="0" cy="-6" r="4.5" />
                                    </g>
                                    <g className="pin" data-state="Kolkata" transform="translate(624.6 271.4)">
                                        <path d="M0 16C-4 6-11 1-11-6a11 11 0 1 1 22 0C11 1 4 6 0 16Z" />
                                        <circle cx="0" cy="-6" r="4.5" />
                                    </g>
                                    <g className="pin" data-state="Chhattisgarh" transform="translate(486.6 291.0)">
                                        <path d="M0 16C-4 6-11 1-11-6a11 11 0 1 1 22 0C11 1 4 6 0 16Z" />
                                        <circle cx="0" cy="-6" r="4.5" />
                                    </g>
                                    <g className="pin" data-state="Hyderabad" transform="translate(399.2 364.6)">
                                        <path d="M0 16C-4 6-11 1-11-6a11 11 0 1 1 22 0C11 1 4 6 0 16Z" />
                                        <circle cx="0" cy="-6" r="4.5" />
                                    </g>
                                    <g className="pin" data-state="Chennai" transform="translate(436.0 450.8)">
                                        <path d="M0 16C-4 6-11 1-11-6a11 11 0 1 1 22 0C11 1 4 6 0 16Z" />
                                        <circle cx="0" cy="-6" r="4.5" />
                                    </g>
                                </g>
                                <g id="labels-left">
                                    <text className="branch-label" data-state="Punjab" x="20" y="65">Punjab</text>
                                    <text className="branch-label" data-state="Rajasthan" x="20" y="145">Rajasthan</text>
                                    <text className="branch-label" data-state="Madhya Pradesh" x="20" y="225">Madhya
                                        Pradesh</text>
                                    <text className="branch-label" data-state="Gujarat" x="20" y="305">Gujarat</text>
                                    <text className="branch-label" data-state="Mumbai" x="20" y="385">Mumbai</text>
                                    <text className="branch-label" data-state="Mangalore" x="20" y="465">Mangalore</text>
                                    <text className="branch-label" data-state="Bengaluru" x="20" y="545">Bengaluru</text>
                                </g>
                                <g id="labels-right">
                                    <text className="branch-label" data-state="Haryana" x="878" y="65">Haryana</text>
                                    <text className="branch-label" data-state="Lucknow" x="878" y="145">Lucknow</text>
                                    <text className="branch-label" data-state="Bihar" x="878" y="225">Bihar</text>
                                    <text className="branch-label" data-state="Kolkata" x="878" y="305">Kolkata</text>
                                    <text className="branch-label" data-state="Chhattisgarh" x="878"
                                        y="385">Chhattisgarh</text>
                                    <text className="branch-label" data-state="Hyderabad" x="878" y="465">Hyderabad</text>
                                    <text className="branch-label" data-state="Chennai" x="878" y="545">Chennai</text>
                                </g>
                            </svg>
                        </div>
                    </div>
                </div>
                <div className="col-lg-5 wow fadeInRight" data-wow-delay="0.2s">
                    <h5 className="branch-list-heading">Explore Our Branches</h5>
                    <div className="branch-city-list">
                        {cities.map((city) => (
                          <button type="button" className="branch-city" data-branch={city} key={city}
                            onMouseEnter={() => setActive(city)} onMouseLeave={() => setActive(null)}
                            onFocus={() => setActive(city)} onBlur={() => setActive(null)}>
                            <span>{city}</span>
                          </button>
                        ))}
                        </div>
                </div>
            </div>
        </div>
    </div>
  )
}
