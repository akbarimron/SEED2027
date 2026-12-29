import { useState } from 'react'

const GREENS = [['#538f37', '#245e31'], ['#6a9b52', '#538f37'], ['#245e31', '#6a9b52']]
const START = [[9, 0.8, 0], [24, 1.15, 1], [71, 0.9, 2], [88, 1.2, 0]].map(([x, s, tone], id) => ({ id, x, s, tone }))

/** A strip of ground above the footer. Every click or key press plants a sprout. */
export default function Garden() {
  const [plants, setPlants] = useState(START)
  const plant = (x) =>
    setPlants((p) => [...p.slice(-39), { id: p.at(-1).id + 1, x, s: 0.7 + Math.random() * 0.8, tone: Math.floor(Math.random() * 3) }])

  return (
    <div className="garden">
      <button
        type="button"
        className="garden-bed"
        onClick={(e) => {
          const r = e.currentTarget.getBoundingClientRect()
          plant(e.detail === 0 ? 5 + Math.random() * 90 : ((e.clientX - r.left) / r.width) * 100)
        }}
      >
        {plants.map((p) => (
          <svg key={p.id} viewBox="0 0 60 80" className="garden-plant" style={{ left: `${p.x}%`, '--s': p.s }} aria-hidden="true">
            <path d="M30 80 Q29 60 30 36" stroke={GREENS[p.tone][1]} strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M30 52 C10 52 2 38 2 22 C18 22 30 32 30 52Z" fill={GREENS[p.tone][0]} />
            <path d="M30 46 C32 26 44 18 58 18 C58 36 48 46 30 46Z" fill={GREENS[p.tone][1]} />
            <path d="M30 38 C22 26 24 12 32 4 C40 14 40 28 30 38Z" fill={GREENS[p.tone][0]} />
          </svg>
        ))}
        <span className="garden-label">Plant a seed</span>
      </button>
      <p className="sr" role="status">{plants.length > START.length ? `${plants.length - START.length} planted` : ''}</p>
    </div>
  )
}
