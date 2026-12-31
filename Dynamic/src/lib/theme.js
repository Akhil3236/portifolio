// Light/dark theme: stored on <html data-theme>, remembered in localStorage,
// and following the OS setting until the visitor picks one themselves.
import { useSyncExternalStore } from 'react'

const KEY = 'theme'
const META = { dark: '#080b0a', light: '#f6f7f6' }
const listeners = new Set()

export function getTheme() {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
}

export function setTheme(theme, { persist = true } = {}) {
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', META[theme])
  if (persist) {
    try {
      localStorage.setItem(KEY, theme)
    } catch {
      /* storage blocked: the choice just won't be remembered */
    }
  }
  listeners.forEach((fn) => fn())
}

function subscribe(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

// Follow OS changes only while the visitor hasn't chosen explicitly.
const media = window.matchMedia('(prefers-color-scheme: light)')
media.addEventListener?.('change', (e) => {
  let stored = null
  try {
    stored = localStorage.getItem(KEY)
  } catch {
    /* ignore */
  }
  if (!stored) setTheme(e.matches ? 'light' : 'dark', { persist: false })
})

export function onThemeChange(fn) {
  return subscribe(fn)
}

export function useTheme() {
  return useSyncExternalStore(subscribe, getTheme, () => 'dark')
}
