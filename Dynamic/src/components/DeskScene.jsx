import { useEffect, useRef, useState } from 'react'
import { setup } from '../data/content'

// Hand-drawn 2D scene of my desk, seen from behind. Pure SVG: scales cleanly,
// follows the light/dark theme through CSS variables, and weighs a few KB.
// Coordinates use an 800 x 640 canvas.

const W = 800
const H = 640

function useClock() {
  const fmt = () => {
    const d = new Date()
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
  }
  const [time, setTime] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 15000)
    return () => clearInterval(id)
  }, [])
  return time
}

// Terminal output on the monitor: [x, width, color, animate?]
const termLines = [
  [356, 150, 'w'], [356, 230, 'm'], [372, 190, 'm'], [372, 120, 'g', 1], [356, 260, 'm'],
  [356, 90, 'b'], [372, 210, 'm', 1], [372, 170, 'm', 1], [372, 140, 'g', 1], [356, 240, 'w'],
  [356, 200, 'm', 1], [372, 160, 'm', 1], [372, 220, 'b', 1], [356, 120, 'g', 1],
]
const sidebar = ['#f87171', '#fbbf24', '#34d399', '#60a5fa', '#a78bfa', '#f472b6', '#34d399', '#fbbf24']

// Keyboard keys laid out on the keyboard's perspective trapezoid
function keyboardKeys() {
  const keys = []
  const rows = 5
  const cols = 14
  for (let r = 0; r < rows; r++) {
    const t = (r + 0.5) / rows
    const y = 508 + t * 44
    const left = 270 - t * 9
    const right = 536 + t * 9
    for (let c = 0; c < cols; c++) {
      if (r === rows - 1 && c > 3 && c < 10) continue // space bar row
      const x = left + ((c + 0.5) / cols) * (right - left)
      keys.push(<circle key={`${r}-${c}`} cx={x} cy={y} r={6 + t * 0.8} className="sc-key" />)
    }
  }
  keys.push(<rect key="space" x={330} y={549} width={134} height={10} rx={5} className="sc-key" />)
  return keys
}

export default function DeskScene() {
  const ref = useRef(null)
  const time = useClock()
  const [active, setActive] = useState(null)

  // Depth parallax: wall, desk and me drift by different amounts.
  useEffect(() => {
    const el = ref.current
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const hero = el?.closest('.hero')
    if (!el || !hero || !fine || reduce) return
    let frame = 0
    const onMove = (e) => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const r = el.getBoundingClientRect()
        el.style.setProperty('--px', ((e.clientX - (r.left + r.width / 2)) / window.innerWidth).toFixed(3))
        el.style.setProperty('--py', ((e.clientY - (r.top + r.height / 2)) / window.innerHeight).toFixed(3))
      })
    }
    const onLeave = () => {
      el.style.setProperty('--px', 0)
      el.style.setProperty('--py', 0)
    }
    hero.addEventListener('pointermove', onMove)
    hero.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      hero.removeEventListener('pointermove', onMove)
      hero.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  // Tap outside closes an open hotspot (touch devices)
  useEffect(() => {
    if (!active) return
    const close = (e) => !e.target.closest?.('.hotspot') && setActive(null)
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [active])

  return (
    <figure className="scene" ref={ref}>
      <svg viewBox={`0 0 ${W} ${H}`} className="scene__svg" role="img" aria-labelledby="scene-title scene-desc">
        <title id="scene-title">Illustration of Akhil at his desk, seen from behind</title>
        <desc id="scene-desc">
          A curved monitor showing a terminal, a MacBook on a stand, a keyboard, a vertical mouse, a gamepad, a round
          speaker, a charging dock with a clock and a comic desk mat.
        </desc>

        <defs>
          <linearGradient id="sc-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--sc-wall-top)" />
            <stop offset="1" stopColor="var(--sc-wall-bottom)" />
          </linearGradient>
          <radialGradient id="sc-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="var(--sc-glow)" stopOpacity="0.55" />
            <stop offset="1" stopColor="var(--sc-glow)" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="sc-bias" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="var(--accent)" stopOpacity="0.5" />
            <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="sc-desk" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#262c2a" />
            <stop offset="1" stopColor="#171b1a" />
          </linearGradient>
          <linearGradient id="sc-screen" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#141a18" />
            <stop offset="1" stopColor="#0d1110" />
          </linearGradient>
          <linearGradient id="sc-lid" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f2f4f3" />
            <stop offset="1" stopColor="#c3c9c6" />
          </linearGradient>
          <radialGradient id="sc-speaker" cx="0.38" cy="0.32" r="0.75">
            <stop offset="0" stopColor="#4a504e" />
            <stop offset="1" stopColor="#121514" />
          </radialGradient>
          <linearGradient id="sc-hair" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6e4a2f" />
            <stop offset="1" stopColor="#3f2818" />
          </linearGradient>
          <linearGradient id="sc-hoodie" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3a4047" />
            <stop offset="1" stopColor="#23272c" />
          </linearGradient>
          <pattern id="sc-dots" width="7" height="7" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.1" fill="#ffffff" />
          </pattern>
          <pattern id="sc-mesh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="6" height="6" fill="#16191b" />
            <line x1="0" y1="0" x2="0" y2="6" stroke="#262b2e" strokeWidth="1.4" />
          </pattern>
          <clipPath id="sc-screen-clip">
            <path d="M252 120 Q470 137 688 120 L688 384 Q470 369 252 384 Z" />
          </clipPath>
          <clipPath id="sc-mat-clip">
            <path d="M150 470 L690 466 L738 594 L116 600 Z" />
          </clipPath>
        </defs>

        {/* ---------- Back layer: wall ---------- */}
        <g className="scene__layer scene__layer--back">
          <rect x="-40" width={W + 80} height="430" fill="url(#sc-wall)" />
          <ellipse cx="470" cy="250" rx="360" ry="230" fill="url(#sc-glow)" className="sc-glow" />
          <ellipse cx="470" cy="255" rx="300" ry="150" fill="url(#sc-bias)" className="sc-bias" />
          {/* framed print */}
          <g className="sc-print">
            <rect x="64" y="86" width="118" height="148" rx="4" fill="var(--sc-frame)" />
            <rect x="74" y="96" width="98" height="128" rx="2" fill="var(--sc-print)" />
            <circle cx="123" cy="146" r="26" fill="none" stroke="var(--accent)" strokeWidth="3" />
            <text x="123" y="153" textAnchor="middle" className="sc-print__code">{'</>'}</text>
            <rect x="92" y="190" width="62" height="4" rx="2" fill="var(--sc-print-ink)" />
            <rect x="102" y="200" width="42" height="3" rx="1.5" fill="var(--sc-print-ink)" opacity="0.6" />
          </g>
        </g>

        {/* ---------- Mid layer: desk and everything on it ---------- */}
        <g className="scene__layer scene__layer--mid">
          {/* desk */}
          <path d="M30 418 L770 418 L800 600 L0 600 Z" fill="url(#sc-desk)" />
          <path d="M30 418 L770 418" stroke="#3a423f" strokeWidth="2" />
          <rect y="600" width={W} height="24" fill="#101413" />
          <rect y="624" width={W} height="16" fill="var(--sc-floor)" />

          {/* monitor arm */}
          <rect x="588" y="412" width="34" height="12" rx="3" fill="#2b3130" />
          <rect x="598" y="384" width="12" height="32" rx="4" fill="#2f3533" />

          {/* monitor */}
          <path d="M240 108 Q470 126 700 108 Q706 108 706 114 L706 394 Q706 400 700 400 Q470 384 240 400 Q234 400 234 394 L234 114 Q234 108 240 108 Z" fill="#0a0c0b" />
          <path d="M252 120 Q470 137 688 120 L688 384 Q470 369 252 384 Z" fill="url(#sc-screen)" />
          <g clipPath="url(#sc-screen-clip)" className="sc-terminal">
            {/* sidebar */}
            <rect x="252" y="118" width="88" height="272" fill="#111715" />
            {sidebar.map((c, i) => (
              <g key={i}>
                <rect x="262" y={146 + i * 17} width="8" height="8" rx="2" fill={c} opacity="0.85" />
                <rect x="276" y={148 + i * 17} width={34 + ((i * 13) % 22)} height="4" rx="2" fill="#5d6a65" />
              </g>
            ))}
            <rect x="258" y={146 + 5 * 17 - 4} width="78" height="16" rx="3" fill="#ffffff" opacity="0.06" />
            {/* output */}
            {termLines.map(([x, w, c, anim], i) => (
              <rect
                key={i}
                x={x}
                y={148 + i * 13.5}
                width={w}
                height="4"
                rx="2"
                className={`sc-line sc-line--${c} ${anim ? 'sc-line--type' : ''}`}
                style={anim ? { animationDelay: `${(i % 7) * 0.55}s` } : undefined}
              />
            ))}
            {/* prompt box */}
            <rect x="350" y="344" width="320" height="18" rx="3" fill="none" stroke="#3b4743" />
            <text x="358" y="357" className="sc-prompt">{'>'}</text>
            <rect x="370" y="348" width="7" height="10" className="sc-cursor" />
            <rect x="560" y="368" width="104" height="4" rx="2" fill="var(--accent)" opacity="0.8" />
          </g>
          {/* screen sheen */}
          <path d="M252 120 Q470 137 688 120 L688 160 Q470 172 252 160 Z" fill="#ffffff" opacity="0.025" />

          {/* organizer with glasses */}
          <g>
            <ellipse cx="140" cy="428" rx="34" ry="6" fill="#000" opacity="0.35" />
            <path d="M121 344 L123 340 L137 336 L154 344" stroke="#7d8682" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <circle cx="126" cy="336" r="11" fill="#9fd8ff" fillOpacity="0.15" stroke="#59625f" strokeWidth="2.5" />
            <circle cx="151" cy="331" r="11" fill="#9fd8ff" fillOpacity="0.15" stroke="#59625f" strokeWidth="2.5" />
            <path d="M137 334 Q139 330 141 333" stroke="#59625f" strokeWidth="2" fill="none" />
            <rect x="152" y="340" width="12" height="16" rx="3" fill="#1d1f1f" />
            <circle cx="158" cy="345" r="2.5" fill="#ef4444" />
            <path d="M110 352 L170 352 L166 424 Q140 432 114 424 Z" fill="#8c9592" />
            <path d="M110 352 L170 352 L169 362 L111 362 Z" fill="#a8b0ad" />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <path key={i} d={`M${116 + i * 10} 366 q5 14 0 28 q-5 14 0 28`} stroke="#737c79" strokeWidth="2" fill="none" />
            ))}
          </g>

          {/* remote */}
          <g>
            <rect x="566" y="430" width="14" height="36" rx="7" fill="#1a1e1d" />
            <circle cx="573" cy="440" r="3" fill="#2e3432" />
            <circle cx="573" cy="449" r="1.5" fill="#3a413e" />
          </g>

          {/* round speaker */}
          <g>
            <ellipse cx="522" cy="446" rx="34" ry="6" fill="#000" opacity="0.4" />
            <circle cx="522" cy="414" r="31" fill="url(#sc-speaker)" />
            <circle cx="522" cy="414" r="31" fill="url(#sc-dots)" opacity="0.06" />
            <path d="M499 436 Q522 448 545 436" stroke="var(--accent)" strokeWidth="2.5" fill="none" strokeLinecap="round" className="sc-ring" />
          </g>

          {/* charging dock with clock, watch and toy jeep */}
          <g>
            <ellipse cx="690" cy="474" rx="84" ry="7" fill="#000" opacity="0.35" />
            <path d="M622 434 L752 430 L772 468 L612 472 Z" fill="#111514" />
            <path d="M622 434 L752 430 L755 436 L620 440 Z" fill="#232927" />
            <ellipse cx="664" cy="450" rx="24" ry="7" fill="#d9dedb" />
            <ellipse cx="664" cy="450" rx="17" ry="4.5" fill="#1b201e" />
            <rect x="712" y="450" width="48" height="15" rx="3" fill="#060807" />
            <text x="736" y="461.5" textAnchor="middle" className="sc-clock">{time}</text>
            {/* watch on its stand */}
            <rect x="733" y="404" width="6" height="28" rx="2" fill="#1d2221" />
            <rect x="724" y="398" width="24" height="28" rx="6" fill="#0d0f0f" stroke="#2c3331" strokeWidth="2" />
            <rect x="728" y="402" width="16" height="20" rx="4" fill="#2a0f12" />
            <rect x="731" y="408" width="10" height="2" rx="1" fill="#f87171" opacity="0.8" />
            {/* toy jeep */}
            <g transform="translate(684 404)">
              <rect x="0" y="6" width="30" height="12" rx="2" fill="#d6dbd8" />
              <rect x="6" y="0" width="16" height="8" rx="1.5" fill="#bfc6c2" />
              <rect x="8" y="2" width="5" height="5" fill="#5d6764" />
              <rect x="15" y="2" width="5" height="5" fill="#5d6764" />
              <circle cx="7" cy="19" r="4" fill="#1c201f" />
              <circle cx="23" cy="19" r="4" fill="#1c201f" />
            </g>
          </g>

          {/* comic desk mat */}
          <path d="M150 470 L690 466 L738 594 L116 600 Z" fill="#1b1b1c" />
          <g clipPath="url(#sc-mat-clip)">
            <rect x="100" y="460" width="660" height="150" fill="url(#sc-dots)" opacity="0.13" />
            <path d="M560 470 L680 468 L708 540 L578 544 Z" fill="none" stroke="#e7e5df" strokeWidth="2" opacity="0.5" />
            <path d="M452 568 Q492 548 530 572 Q500 602 452 594 Z" fill="#e7e5df" opacity="0.9" />
            <text x="464" y="588" className="sc-pow">POW!</text>
            <path d="M600 556 l18 -22 l6 18 l22 -10 l-10 20 l24 6 l-24 10 l10 18 l-22 -8 l-8 20 l-8 -20 l-22 8 l10 -18 l-22 -10 l22 -6 Z" fill="#dc2626" opacity="0.9" />
            <rect x="640" y="575" width="70" height="20" rx="3" fill="#e7e5df" transform="rotate(-6 675 585)" />
          </g>

          {/* MacBook on a stand */}
          <g>
            <path d="M44 560 L262 548" stroke="#262b2a" strokeWidth="8" strokeLinecap="round" />
            <path d="M70 556 L78 470 M232 548 L224 466" stroke="#2d3331" strokeWidth="5" strokeLinecap="round" />
            <path d="M58 442 L240 432 Q246 432 247 438 L266 540 Q267 546 261 547 L44 556 Q38 556 39 550 L52 448 Q53 442 58 442 Z" fill="url(#sc-lid)" />
            <path d="M58 442 L240 432 Q246 432 247 438 L249 448 L54 458 L55 448 Q56 443 58 442 Z" fill="#ffffff" opacity="0.5" />
            <circle cx="150" cy="492" r="9" fill="#d5dad8" />
            <g transform="translate(206 504) rotate(-14)">
              <circle r="17" fill="#ecfdf5" stroke="#10b981" strokeWidth="3" />
              <text y="6" textAnchor="middle" className="sc-sticker">$</text>
            </g>
            <path d="M20 470 Q32 470 40 472" stroke="#5b6461" strokeWidth="3" fill="none" />
            <circle cx="41" cy="472" r="2.4" fill="#4ade80" className="sc-led" />
          </g>

          {/* keyboard */}
          <g>
            <path d="M266 500 L540 497 L552 560 L256 564 Z" fill="#0f1211" />
            <path d="M266 500 L540 497 L541 504 L265 507 Z" fill="#3b4341" />
            {keyboardKeys()}
          </g>

          {/* gamepad, resting on the front-left of the mat */}
          <g transform="translate(-200 118) rotate(-14 380 450)">
            <ellipse cx="380" cy="470" rx="48" ry="6" fill="#000" opacity="0.35" />
            <path d="M344 438 C350 424 410 424 416 438 L428 462 C432 474 416 478 408 468 L398 456 L362 456 L352 468 C344 478 328 474 332 462 Z" fill="#1c2023" stroke="#4a5357" strokeWidth="1.6" />
            <path d="M368 431 L392 431" stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round" className="sc-led" />
            <path d="M350 434 C360 427 400 427 410 434" stroke="#2d3336" strokeWidth="2" fill="none" />
            <rect x="368" y="432" width="24" height="12" rx="3" fill="#22272a" />
            <circle cx="363" cy="452" r="5" fill="#2c3235" />
            <circle cx="397" cy="452" r="5" fill="#2c3235" />
            <circle cx="350" cy="442" r="2" fill="#3b4246" />
            <circle cx="410" cy="442" r="2" fill="#3b4246" />
          </g>

          {/* vertical mouse */}
          <g>
            <ellipse cx="628" cy="552" rx="26" ry="6" fill="#000" opacity="0.45" />
            <path d="M606 548 C600 520 616 500 634 502 C652 504 656 526 650 548 C644 558 612 558 606 548 Z" fill="#1a1d1c" />
            <path d="M616 512 C622 504 636 503 642 510" stroke="#3a403e" strokeWidth="2" fill="none" />
          </g>
        </g>

        {/* ---------- Front layer: me and the chair ---------- */}
        <g className="scene__layer scene__layer--front">
          <g className="sc-me">
            {/* arms reach forward to keyboard and mouse */}
            <path d="M256 430 C252 470 270 500 286 518" stroke="url(#sc-hoodie)" strokeWidth="36" strokeLinecap="round" fill="none" />
            <path d="M404 428 C470 452 560 500 602 524" stroke="url(#sc-hoodie)" strokeWidth="36" strokeLinecap="round" fill="none" />
            <ellipse cx="292" cy="524" rx="15" ry="10" fill="#d9ad8a" transform="rotate(20 292 524)" />
            <g className="sc-hand">
              <ellipse cx="622" cy="518" rx="18" ry="12" fill="#d9ad8a" transform="rotate(-25 622 518)" />
            </g>

            {/* hood bunched at the neck, then shoulders */}
            <path d="M226 640 L230 470 C232 430 250 406 290 396 Q330 386 370 396 C410 406 428 430 430 470 L434 640 Z" fill="url(#sc-hoodie)" />
            <ellipse cx="330" cy="400" rx="54" ry="20" fill="#2a2f35" />
            <path d="M290 396 Q330 386 370 396" stroke="var(--sc-rim)" strokeWidth="2.5" fill="none" opacity="0.45" />
            <path d="M232 455 C236 425 254 405 288 397" stroke="var(--sc-rim)" strokeWidth="2" fill="none" opacity="0.3" />
            <path d="M428 455 C424 425 406 405 372 397" stroke="var(--sc-rim)" strokeWidth="2" fill="none" opacity="0.3" />

            {/* neck, ears, head (back view, mostly hair) */}
            <rect x="314" y="356" width="32" height="40" rx="12" fill="#c99877" />
            <ellipse cx="291" cy="336" rx="7" ry="11" fill="#d9ad8a" />
            <ellipse cx="369" cy="336" rx="7" ry="11" fill="#d9ad8a" />
            <path d="M292 330 C288 290 306 276 330 276 C356 276 374 292 368 332 C366 352 356 368 330 370 C304 368 294 352 292 330 Z" fill="url(#sc-hair)" />
            {/* volume on top, swept like the avatar */}
            <path d="M296 302 C292 276 318 262 340 266 C362 270 376 286 370 304 C362 290 344 284 326 288 C312 291 302 296 296 302 Z" fill="#7b5334" />
            <path d="M306 288 C318 274 344 272 358 282" stroke="#94673f" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M302 300 C300 286 318 272 340 272 C356 272 368 282 368 296" stroke="var(--sc-rim)" strokeWidth="2.5" fill="none" opacity="0.55" />
            {/* glasses temples peeking over the ears */}
            <path d="M286 326 L296 328 M374 326 L364 328" stroke="#3c4441" strokeWidth="2.5" strokeLinecap="round" />
          </g>

          {/* chair back */}
          <g>
            <path d="M262 640 L264 500 C264 476 284 466 330 466 C376 466 396 476 396 500 L398 640 Z" fill="url(#sc-mesh)" />
            <path d="M262 640 L264 500 C264 476 284 466 330 466 C376 466 396 476 396 500 L398 640" stroke="#30373b" strokeWidth="6" fill="none" />
            <path d="M300 480 Q330 474 360 480" stroke="#3b4347" strokeWidth="2" fill="none" />
          </g>
        </g>
      </svg>

      {setup.map((item) => {
        const left = (item.x / W) * 100
        const top = (item.y / H) * 100
        const place = [item.y < 140 ? 'below' : 'above', item.x < 170 ? 'start' : item.x > 630 ? 'end' : 'center'].join(' ')
        return (
          <button
            key={item.id}
            type="button"
            className={`hotspot ${active === item.id ? 'is-open' : ''}`}
            style={{ left: `${left}%`, top: `${top}%` }}
            aria-label={`${item.name}: ${item.note}`}
            aria-expanded={active === item.id}
            onClick={() => setActive((a) => (a === item.id ? null : item.id))}
          >
            <span className="hotspot__dot" aria-hidden="true" />
            <span className={`hotspot__tip ${place}`} aria-hidden="true">
              <strong>{item.name}</strong>
              <span>{item.note}</span>
            </span>
          </button>
        )
      })}
    </figure>
  )
}
