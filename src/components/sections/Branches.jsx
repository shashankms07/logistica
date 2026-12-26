import { useEffect, useState } from 'react'
import mapDots from './mapDots'
import './BranchesNetwork.css'

const HEAD_OFFICE = { name: 'Bengaluru', x: 209.5, y: 576.5 }

const regions = [
  {
    name: 'North India', x: 188.3, y: 192.6,
    branches: 'Punjab, Haryana, Rajasthan, Lucknow',
    route: 'M209.5 576.5 Q252.7 381.6 188.3 192.6',
  },
  {
    name: 'West India', x: 108.7, y: 435.5,
    branches: 'Mumbai, Gujarat',
    route: 'M209.5 576.5 Q178.8 491.9 108.7 435.5',
  },
  {
    name: 'Central India', x: 237.5, y: 347.3,
    branches: 'Madhya Pradesh, Chhattisgarh',
    route: 'M209.5 576.5 Q191.4 458.0 237.5 347.3',
  },
  {
    name: 'East India', x: 417.3, y: 335.7,
    branches: 'Kolkata, Bihar',
    route: 'M209.5 576.5 Q279.7 427.0 417.3 335.7',
  },
  {
    name: 'South India', x: 266.9, y: 574.0,
    branches: 'Chennai, Hyderabad, Mangalore',
    route: 'M209.5 576.5 Q238.2 604.5 266.9 574.0',
  },
]

export default function Branches() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  // highlight the regions one by one until the visitor picks one
  useEffect(() => {
    if (paused) return
    const id = setInterval(() => setActive((i) => (i + 1) % regions.length), 2500)
    return () => clearInterval(id)
  }, [paused])

  const pick = (i) => {
    setActive(i)
    setPaused(true)
  }
  const release = () => setPaused(false)

  return (
    <section className="net">
      <div className="net-text">
        <h6 className="net-kicker">Our Network</h6>
        <h1 className="net-title">
          Connecting Businesses<br /><span>Across India</span>
        </h1>
        <p>From our head office in {HEAD_OFFICE.name}, we connect businesses through our branches across India.</p>

        <div className="net-stats">
          <div><b>14</b>Branch locations</div>
          <div><b>{regions.length}</b>Regions served</div>
        </div>

        <div className="net-regions">
          {regions.map((r, i) => (
            <button type="button" key={r.name} className={i === active ? 'on' : ''}
              onMouseEnter={() => pick(i)} onMouseLeave={release}
              onFocus={() => pick(i)} onBlur={release} onClick={() => pick(i)}>
              {r.name}
            </button>
          ))}
        </div>
        <div className="net-info">{regions[active].branches}</div>
      </div>

      <div className="net-map">
        <svg viewBox="0 0 640 740" role="img" aria-label="Renport Logistics routes across India">
          <path className="net-dots" d={mapDots} />

          {regions.map((r, i) => (
            <g key={r.name} className={`net-route${i === active ? ' on' : ''}`}>
              <path className="net-line" d={r.route} />
              <path className="net-flow" d={r.route} />
              <circle className="net-truck" r="4">
                <animateMotion dur="3s" begin={`-${i * 0.6}s`} repeatCount="indefinite" path={r.route} />
              </circle>
            </g>
          ))}

          <g transform={`translate(${HEAD_OFFICE.x} ${HEAD_OFFICE.y})`}>
            <circle className="net-pulse" r="28" />
            <circle className="net-office-dot" r="11" />
            <rect className="net-office-tag" x="-60" y="22" width="120" height="44" rx="22" />
            <text y="42">{HEAD_OFFICE.name}</text>
            <text y="58" className="net-small">Head Office</text>
          </g>

          {regions.map((r, i) => {
            const width = r.name.length * 8.4 + 28
            return (
              <g key={r.name} className={`net-region${i === active ? ' on' : ''}`}
                transform={`translate(${r.x} ${r.y})`}
                onMouseEnter={() => pick(i)} onMouseLeave={release} onClick={() => pick(i)}>
                <circle r="9" />
                <rect x={-width / 2} y="-52" width={width} height="32" rx="16" />
                <text y="-31">{r.name}</text>
              </g>
            )
          })}
        </svg>
        
      </div>
    </section>
  )
}