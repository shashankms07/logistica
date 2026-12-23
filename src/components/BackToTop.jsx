import { useEffect, useState } from 'react'


export default function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) return null
  return (
    <button type="button" aria-label="Back to top"
      className="btn btn-lg btn-primary btn-lg-square rounded-0 back-to-top" style={{ display: 'flex' }}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
      <i className="bi bi-arrow-up"></i>
    </button>
  )
}
