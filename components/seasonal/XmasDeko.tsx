'use client'

import { useEffect, useId, useState } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'

// Christmas decorations for December.
// Visitors see the pieces listed in XMAS_ON. Empty that list in January to
// take the decoration down.
// To try a different set on one page, add ?deko=<names> to its address,
// e.g. /?deko=lichter,stern, /?deko=alles or /?deko=nichts.
export type DekoPiece = 'lichter' | 'stern' | 'schleife' | 'tannen'
const XMAS_ON: DekoPiece[] = ['lichter', 'stern', 'schleife', 'tannen']

const GOLD = '#E8C98E'
const CREAM = '#F5E6D3'
const BURGUNDY = '#651A1A'

export function useDeko(piece: DekoPiece): boolean {
  const [on, setOn] = useState(XMAS_ON.includes(piece))
  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search).get('deko')
      if (q === null) return
      const list = q.split(',')
      setOn(list.includes('alles') || list.includes(piece))
    } catch {
      /* keep the default */
    }
  }, [piece])
  return on
}

/* 1. String of lights hanging from the header. Goes inside <nav> (sticky). */
export function XmasLights() {
  const on = useDeko('lichter')
  if (!on) return null
  const colours = ['#F7C873', '#FFF4DA', '#F2A654']
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-full flex h-11 overflow-hidden">
      <style>{`@keyframes emilia-twinkle{0%,100%{opacity:1}50%{opacity:.4}}@media (prefers-reduced-motion:reduce){.emilia-bulb{animation:none!important}}`}</style>
      {/* The wire is a plain drawing; the bulbs are ordinary boxes with a glow.
          (Animated groups inside the SVG left a dark band under the header.) */}
      {Array.from({ length: 24 }, (_, tile) => (
        <div key={tile} className="relative h-11 w-[120px] shrink-0">
          <svg width="120" height="32" viewBox="0 0 120 32" className="absolute left-0 top-0">
            <path d="M0,0.5 Q60,20.5 120,0.5" fill="none" stroke="#2B0A0A" strokeOpacity=".8" strokeWidth="1" />
            {[[30, 8], [60, 10.5], [90, 8]].map(([x, y], i) => (
              <rect key={i} x={x - 1.5} y={y - 0.5} width="3" height="3.2" rx=".7" fill="#2B0A0A" />
            ))}
          </svg>
          {[[30, 8], [60, 10.5], [90, 8]].map(([x, y], i) => {
            const n = tile * 3 + i
            const c = colours[n % 3]
            return (
              <span
                key={i}
                className="emilia-bulb absolute block"
                style={{
                  left: x - 4,
                  top: y + 2.4,
                  width: 8,
                  height: 11,
                  borderRadius: '50%',
                  background: c,
                  boxShadow: `0 0 10px 3px ${c}b3`,
                  animation: `emilia-twinkle ${2.4 + (n % 4) * 0.5}s ease-in-out ${-(n % 5) * 0.6}s infinite`,
                }}
              />
            )
          })}
        </div>
      ))}
    </div>
  )
}

/* 2. Gold star on the dot of the first "i" of the logo. The parent must be
      position:relative and wrap the logo image. Sizes are fractions of the
      logo width (the dot sits 55.5% across and 6% of the width down). */
export function XmasLogoStar() {
  const on = useDeko('stern')
  if (!on) return null
  const pts = Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 === 0 ? 50 : 22
    const a = (Math.PI / 5) * i - Math.PI / 2
    return `${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`
  }).join(' ')
  // The star is a tenth of the logo wide. The dot of the "i" is wider than
  // the body of a star that size, so a disc in the header colour hides it.
  const box = "pointer-events-none absolute left-[55.5%] top-0"
  return (
    <>
      <svg aria-hidden="true" viewBox="0 0 100 100" className={box} style={{ width: '7.4%', marginTop: '2.34%', transform: 'translateX(-50%)' }}>
        <circle cx="50" cy="50" r="50" fill={BURGUNDY} />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        className={box}
        style={{ width: '10%', marginTop: '1.04%', transform: 'translateX(-50%)', filter: 'drop-shadow(0 0 2px rgba(232,201,142,.6))' }}
      >
        <polygon points={pts} fill={GOLD} />
      </svg>
    </>
  )
}

/* 3. Gift ribbon and bow across the top right corner of a cake photo. */
export function XmasBow() {
  const on = useDeko('schleife')
  const id = useId().replace(/:/g, '')
  if (!on) return null
  const g = `url(#${id}g)`
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      className="pointer-events-none absolute right-0 top-0 z-20 h-16 w-16 md:h-24 md:w-24"
      style={{ filter: 'drop-shadow(0 2px 3px rgba(0,0,0,.4))' }}
    >
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FBEBC2" />
          <stop offset=".5" stopColor="#E4C07E" />
          <stop offset="1" stopColor="#B98E4E" />
        </linearGradient>
      </defs>
      <polygon points="14,0 27,0 64,37 64,50" fill={g} />
      <g transform="translate(40 24) rotate(45)">
        <path d="M-1,1 L-8,17 L-4,15 L-2,19 L2,3 Z" fill={g} stroke="#9C7739" strokeWidth=".5" />
        <path d="M1,1 L8,17 L4,15 L2,19 L-2,3 Z" fill={g} stroke="#9C7739" strokeWidth=".5" />
        <path d="M0,0 C-5,-12 -21,-12 -19,-1 C-18,8 -6,6 0,0 Z" fill={g} stroke="#9C7739" strokeWidth=".5" />
        <path d="M0,0 C5,-12 21,-12 19,-1 C18,8 6,6 0,0 Z" fill={g} stroke="#9C7739" strokeWidth=".5" />
        <path d="M-5,-2 C-8,-8 -16,-8 -15,-2 C-14,3 -8,2 -5,-2 Z" fill="#8A6630" opacity=".45" />
        <path d="M5,-2 C8,-8 16,-8 15,-2 C14,3 8,2 5,-2 Z" fill="#8A6630" opacity=".45" />
        <rect x="-3.6" y="-4" width="7.2" height="7.6" rx="2.2" fill={g} stroke="#9C7739" strokeWidth=".5" />
      </g>
    </svg>
  )
}

/* 4. Row of firs in gold line along the top of the footer. */
export function XmasTrees() {
  const on = useDeko('tannen')
  const { locale } = useLanguage()
  const id = useId().replace(/:/g, '')
  if (!on) return null
  const G = 74 // ground line
  const firs = [
    [26, 42, 14], [62, 28, 10], [104, 56, 18], [148, 32, 11],
    [188, 48, 15], [230, 26, 9], [272, 60, 19], [322, 36, 12],
  ]
  const fir = ([cx, h, w]: number[]) => {
    const y0 = G - h, y1 = G - h * 0.62, y2 = G - h * 0.34, y3 = G - h * 0.08
    const w1 = w * 0.5, w2 = w * 0.76
    return `M${cx},${y0} L${cx + w1},${y1} L${cx + w1 * 0.4},${y1} L${cx + w2},${y2} L${cx + w2 * 0.4},${y2} L${cx + w},${y3} L${cx - w},${y3} L${cx - w2 * 0.4},${y2} L${cx - w2},${y2} L${cx - w1 * 0.4},${y1} L${cx - w1},${y1} Z M${cx},${y3} V${G}`
  }
  const flakes = [[12, 14], [48, 30], [84, 10], [126, 22], [168, 8], [208, 20], [250, 12], [300, 6], [344, 18], [70, 50], [210, 44], [338, 46]]
  return (
    <div aria-hidden="true" className="-mt-20 mb-12 text-center">
      <svg width="100%" height="84" className="block">
        <defs>
          <pattern id={`${id}p`} width="360" height="84" patternUnits="userSpaceOnUse">
            {firs.map((f, i) => (
              <path key={i} d={fir(f)} fill="rgba(232,201,142,.09)" stroke={GOLD} strokeWidth="1.1" strokeLinejoin="round" />
            ))}
            {flakes.map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 1.4 : 0.9} fill={CREAM} opacity={i % 2 ? 0.75 : 0.45} />
            ))}
            <path d={`M0,${G} H360`} stroke={GOLD} strokeOpacity=".45" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="84" fill={`url(#${id}p)`} />
      </svg>
      <p className="mt-5 font-serif text-xl italic text-[#E8C98E]">
        {locale === 'de' ? 'Frohe Festtage' : 'Happy Holidays'}
      </p>
    </div>
  )
}
