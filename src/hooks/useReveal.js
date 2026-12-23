import { useEffect } from 'react'

// plays the animate.css animation every time a .wow element scrolls into view
export default function useReveal(key) {
  useEffect(() => {
    // start the animation once the element is well inside the screen
    const enter = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return
        target.style.animationDelay = target.dataset.wowDelay || '0s'
        target.classList.add('animated')
      })
    }, { rootMargin: '0px 0px -10% 0px' })

    // reset it after it has fully left the screen, so it can play again
    const leave = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) target.classList.remove('animated')
      })
    })

    const observeAll = () =>
      document.querySelectorAll('.wow').forEach((el) => {
        enter.observe(el)
        leave.observe(el)
      })

    observeAll()
    const watcher = new MutationObserver(observeAll)
    watcher.observe(document.getElementById('root'), { childList: true, subtree: true })

    return () => {
      enter.disconnect()
      leave.disconnect()
      watcher.disconnect()
    }
  }, [key])
}