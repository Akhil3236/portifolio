import { useEffect, useState } from 'react'

// Adds .is-visible to every [data-reveal] element as it scrolls into view.
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]:not(.is-visible)')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        // Items entering together reveal one after another, top-left first.
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
        visible.forEach((entry, i) => {
          const el = entry.target
          const delay = Math.min(i * 80, 400)
          if (delay) {
            el.style.transitionDelay = `${delay}ms`
            // Clear it afterwards so hover transitions aren't delayed.
            setTimeout(() => (el.style.transitionDelay = ''), delay + 800)
          }
          el.classList.add('is-visible')
          io.unobserve(el)
        })
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

// Returns the id of the section currently in the middle of the viewport.
export function useActiveSection(ids) {
  const [active, setActive] = useState('')
  const key = ids.join(',')
  useEffect(() => {
    const sections = key
      .split(',')
      .map((id) => document.getElementById(id))
      .filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [key])
  return active
}

// Minimal typewriter that cycles through words. Static for reduced motion.
export function useTypewriter(words, { type = 70, erase = 40, hold = 1600 } = {}) {
  const [text, setText] = useState(words[0])
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let i = 0
    let len = words[0].length
    let deleting = true
    let timer
    const tick = () => {
      const word = words[i]
      if (deleting) {
        len -= 1
        if (len <= 0) {
          deleting = false
          i = (i + 1) % words.length
        }
      } else {
        len += 1
      }
      const current = words[i]
      setText(current.slice(0, Math.max(len, 0)))
      let delay = deleting ? erase : type
      if (!deleting && len >= current.length) {
        deleting = true
        delay = hold
      }
      if (word !== current && len === 0) delay = 300
      timer = setTimeout(tick, delay)
    }
    timer = setTimeout(tick, hold)
    return () => clearTimeout(timer)
  }, [words, type, erase, hold])
  return text
}
