import { useState } from 'react'

const CARDS = ['/speakers', '/participants']

/** Shown while a page is loading. It has the shape of the page that is on its way. */
export default function Skeleton({ path }) {
  const cards = CARDS.includes(path)
  return (
    <div role="status">
      <span className="sr">Loading</span>
      <div aria-hidden="true">
        <div className="sk-head"><div className="wrap"><i className="sk sk-dark sk-title" /><i className="sk sk-dark sk-line" /><i className="sk sk-dark sk-line sk-short" /></div></div>
        <div className="wrap sk-body">
          <i className="sk sk-bar" />
          {cards
            ? <div className="sk-cards">{Array.from({ length: 8 }, (_, i) => <div key={i}><i className="sk sk-photo" /><i className="sk sk-line" /><i className="sk sk-line sk-short" /></div>)}</div>
            : <div className="sk-rows">{Array.from({ length: 6 }, (_, i) => <div key={i}><i className="sk sk-line" /><i className="sk sk-line" /></div>)}</div>}
        </div>
      </div>
    </div>
  )
}

/** An image that shows a skeleton until it has loaded. */
export function Img({ className = '', alt, ...rest }) {
  const [ready, setReady] = useState(false)
  const done = () => setReady(true)
  return <img ref={(el) => { if (el?.complete && el.naturalWidth) done() }} className={`${className} ${ready ? '' : 'sk'}`.trim() || undefined} alt={alt} onLoad={done} onError={done} {...rest} />
}
