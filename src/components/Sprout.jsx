import { useEffect, useRef } from 'react'
import { LOGO } from '../data/logo.js'

const Shape = ({ part, fill, className }) => (
  <path className={className} transform={`matrix(1 0 0 -1 ${part.x} ${part.y})`} d={part.d} fill={fill} />
)

const NODES = [[2412, 1267], [2637, 1212], [2589, 1466]]

/** The official S.E.E.D. sprout. `grow` plays the growing animation once; leaves lean toward the pointer. */
export default function Sprout({ grow = false, soil = true, sway = false, className = '', title }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!sway || !window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return
    let frame
    const move = (e) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const r = ref.current?.getBoundingClientRect()
        if (r) ref.current.style.setProperty('--sway', Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / (innerWidth / 2))).toFixed(3))
      })
    }
    addEventListener('pointermove', move, { passive: true })
    return () => { removeEventListener('pointermove', move); cancelAnimationFrame(frame) }
  }, [sway])

  return (
    <svg ref={ref} viewBox={soil ? '1100 630 1730 1745' : '1100 630 1730 1590'} className={`sprout ${grow ? 'sprout-grow' : ''} ${className}`} role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <defs>
        <linearGradient id="circuit" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#4c7d2c" /><stop offset=".45" stopColor="#a9bf16" /><stop offset="1" stopColor="#c9d80a" />
        </linearGradient>
        <linearGradient id="joint" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#538f37" /><stop offset="1" stopColor="#245e31" />
        </linearGradient>
        <clipPath id="joint-clip"><Shape part={LOGO.topLeaf} /><Shape part={LOGO.stem} /></clipPath>
      </defs>
      <g className="sway sway-top"><g className="grow grow-top"><Shape part={LOGO.topLeaf} fill="#538f37" /></g></g>
      <g className="sway sway-left"><g className="grow grow-left">
        <Shape part={LOGO.leftLeaf} fill="#538f37" />
        <Shape part={LOGO.bulb} fill="#f2f3e9" className="bulb" />
        <Shape part={LOGO.bulbInner} fill="#538f37" className="bulb-core" />
        <Shape part={LOGO.bulbBase} fill="#f2f3e9" className="bulb" />
      </g></g>
      <g className="grow grow-stem">
        <Shape part={LOGO.stem} fill="#245e31" />
        <rect x="1920" y="1531" width="92" height="100" fill="url(#joint)" clipPath="url(#joint-clip)" />
      </g>
      <g className="sway sway-right"><g className="grow grow-right">
        <Shape part={LOGO.rightLeaf} fill="#245e31" />
        <g className="circuit" fill="none" stroke="url(#circuit)" strokeWidth="42" strokeLinejoin="round" strokeLinecap="round">
          <path pathLength="1" d="M2018 1965 C2030 1850 2110 1755 2232 1632 L2232 1475 L2371 1312" />
          <path pathLength="1" d="M2232 1632 L2356 1508 L2597 1254" />
          <path pathLength="1" d="M2246 1618 L2440 1610 L2545 1508" />
        </g>
        {NODES.map(([x, y], i) => <circle key={i} className="node" style={{ '--i': i }} cx={x} cy={y} r="43" fill="#245e31" stroke="#c9d80a" strokeWidth="34" />)}
      </g></g>
      {soil && <Shape part={LOGO.soil} fill="#794b29" />}
    </svg>
  )
}
