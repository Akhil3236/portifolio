// Cal.com is loaded lazily (idle time, hover, or first click) so it never
// blocks the initial page load.
import { profile } from '../data/content'
import { getTheme, onThemeChange } from './theme'

const NAMESPACE = '15min'
let calPromise = null
let ready = false

const withTimeout = (promise, ms) =>
  Promise.race([promise, new Promise((_, reject) => setTimeout(() => reject(new Error('Cal timeout')), ms))])

export function loadCal() {
  if (!calPromise) {
    calPromise = import('@calcom/embed-react')
      .then(({ getCalApi }) => getCalApi({ namespace: NAMESPACE }))
      .then(async (cal) => {
        onThemeChange(() => cal('ui', { theme: getTheme() }))
        cal('ui', {
          theme: getTheme(),
          cssVarsPerTheme: {
            light: { 'cal-brand': '#059669' },
            dark: { 'cal-brand': '#34d399' },
          },
          hideEventTypeDetails: false,
          layout: 'month_view',
        })
        // embed.js registers this element once it has actually executed and
        // attached its click listener for data-cal-* buttons.
        await withTimeout(customElements.whenDefined('cal-modal-box'), 12000)
        ready = true
        return cal
      })
      .catch((err) => {
        calPromise = null
        throw err
      })
  }
  return calPromise
}

export function preloadCalWhenIdle() {
  const run = () => loadCal().catch(() => {})
  if ('requestIdleCallback' in window) window.requestIdleCallback(run, { timeout: 4000 })
  else setTimeout(run, 2500)
}

// Props to spread on any button that should open the booking modal.
export const calButtonProps = {
  'data-cal-namespace': NAMESPACE,
  'data-cal-link': profile.calLink,
  'data-cal-config': '{"layout":"month_view"}',
  onPointerEnter: () => loadCal().catch(() => {}),
  onFocus: () => loadCal().catch(() => {}),
  onClick: async (e) => {
    // Once loaded, Cal's own listener handles data-cal-* clicks.
    if (ready) return
    const button = e.currentTarget
    button.setAttribute('aria-busy', 'true')
    try {
      await loadCal()
      button.click() // replay the click now that Cal is listening
    } catch {
      window.open(`https://cal.com/${profile.calLink}`, '_blank', 'noopener')
    } finally {
      button.removeAttribute('aria-busy')
    }
  },
}
