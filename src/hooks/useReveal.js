import { useEffect } from 'react'

// Replaces wow.js: starts the animate.css animation when an element scrolls into view
export default function useReveal(key) {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return
        target.style.animationDelay = target.dataset.wowDelay || '0s'
        target.classList.add('animated')
        observer.unobserve(target)
      })
    })
    document.querySelectorAll('.wow:not(.animated)').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [key])
}
