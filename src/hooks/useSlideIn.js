import { useEffect } from 'react'

// slides elements in every time they scroll into view: [[selector, direction], ...]
export default function useSlideIn(animations, key) {
  useEffect(() => {
    const enter = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (isIntersecting) target.classList.add('show')
      })
    }, { rootMargin: '0px 0px -10% 0px' })

    const leave = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) target.classList.remove('show')
      })
    })

    animations.forEach(([selector, direction]) => {
      document.querySelectorAll(selector).forEach((el, i) => {
        el.classList.add('slide', direction)
        el.style.animationDelay = `${(i % 4) * 0.15}s`
        enter.observe(el)
        leave.observe(el)
      })
    })

    return () => {
      enter.disconnect()
      leave.disconnect()
    }
  }, [key])
}