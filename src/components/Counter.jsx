import { useEffect, useRef, useState } from 'react'

export default function Counter({ end, className }) {
  const ref = useRef(null)
  const [value, setValue] = useState(0)

  useEffect(() => {
    let frame
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      let start
      const tick = (time) => {
        start ??= time
        const progress = Math.min((time - start) / 2000, 1)
        setValue(Math.round(progress * end))
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    })
    observer.observe(ref.current)
    return () => { observer.disconnect(); cancelAnimationFrame(frame) }
  }, [end])

  return <h2 ref={ref} className={className}>{value}</h2>
}
