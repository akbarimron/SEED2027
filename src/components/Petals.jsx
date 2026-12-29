import { useState } from 'react'

const TONES = ['leaf', 'green', 'sprout', 'sun', 'leaf', 'green', 'soil', 'sprout']

/** Geometric leaf tiles from the S.E.E.D. event artwork. Each tile turns when the pointer passes over it. */
export default function Petals({ cols = 4, rows = 2, seed = 0, className = '' }) {
  const [turns, setTurns] = useState({})
  return (
    <div className={`petals ${className}`} style={{ '--cols': cols }} aria-hidden="true">
      {Array.from({ length: cols * rows }, (_, i) => {
        const k = (i * 5 + seed * 3 + Math.floor(i / cols) * 2) % TONES.length
        const base = (i + Math.floor(i / cols) + seed) % 2
        return (
          <i
            key={i}
            className={`petal petal-${TONES[k]}`}
            style={{ '--turn': `${(base + (turns[i] || 0)) * 90}deg`, '--i': i }}
            onPointerEnter={() => setTurns((t) => ({ ...t, [i]: (t[i] || 0) + 1 }))}
          />
        )
      })}
    </div>
  )
}
