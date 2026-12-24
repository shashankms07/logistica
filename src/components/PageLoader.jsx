import { useLayoutEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

// shows a moving truck each time a page opens
export default function PageLoader() {
  const { pathname } = useLocation()
  const [visible, setVisible] = useState(true)

  useLayoutEffect(() => {
    setVisible(true)
    const timer = setTimeout(() => setVisible(false), 600) // how long it shows
    return () => clearTimeout(timer)
  }, [pathname])

  if (!visible) return null

  return (
    <div className="loader" role="status" aria-label="Loading">
      <img src="/img/Logos/Logo.png" alt="" onError={(e) => { e.currentTarget.style.display = 'none' }} />
      <div className="loader-road">
        <svg className="loader-truck" viewBox="0 0 130 70" aria-hidden="true">
          <rect x="4" y="8" width="76" height="44" rx="4" fill="#060315" />
          <path d="M84 20h22l18 18v14H84z" fill="#ff3e41" />
          <path d="M90 25h13l11 12H90z" fill="#fff" />
          {[26, 104].map((x) => (
            <g className="loader-wheel" key={x}>
              <circle cx={x} cy="54" r="11" fill="#222" />
              <circle cx={x} cy="54" r="5" fill="#ddd" />
              <path d={`M${x - 8} 54h16M${x} 46v16`} stroke="#ddd" strokeWidth="2" />
            </g>
          ))}
        </svg>
      </div>
    </div>
  )
}