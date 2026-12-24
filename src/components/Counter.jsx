import { useEffect, useRef, useState } from 'react'

// counts up each time it scrolls into view
export default function Counter({ end, start = 0, suffix = '', className, as: Tag = 'h2' }) {
  const ref = useRef(null)
  const [value, setValue] = useState(start)

  useEffect(() => {
    let frame
    let running = false
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        cancelAnimationFrame(frame)
        running = false
        setValue(start)
        return
      }
      if (running) return
      running = true
      let begin
      const tick = (time) => {
        begin ??= time
        const progress = Math.min((time - begin) / 2000, 1)
        setValue(Math.round(start + progress * (end - start)))
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    })
    observer.observe(ref.current)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [start, end])

  return <Tag ref={ref} className={className}>{value}{suffix}</Tag>
}