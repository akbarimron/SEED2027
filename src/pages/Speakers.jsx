import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { Img } from '../components/Skeleton.jsx'
import { Dialog, PageHead, Switch } from '../components/ui.jsx'
import { SPEAKERS, appearances, speakerById } from '../data/people.js'

const COUNTRIES = ['All', 'Korea', 'Indonesia', 'USA'].map((c) => ({ id: c, label: c === 'All' ? 'Everyone' : c }))

export default function Speakers() {
  const [params, setParams] = useSearchParams()
  const [country, setCountry] = useState('All')
  const s = speakerById[params.get('speaker')]
  const show = (id) => setParams(id ? { speaker: id } : {}, { preventScrollReset: true, replace: !id })
  const list = SPEAKERS.filter((x) => country === 'All' || x.country === country)

  return (
    <>
      <title>Speakers | S.E.E.D. 2027</title>
      <PageHead title="Speakers" seed={5}><p>Fourteen educators, engineers and scientists teach the sessions, and many of them judge the competition on Day 2.</p></PageHead>
      <section className="sec">
        <div className="wrap">
          <Switch id="country" label="Country" options={COUNTRIES} value={country} onChange={setCountry} />
          <ul className="faces">
            <AnimatePresence mode="popLayout" initial={false}>
              {list.map((x) => (
                <motion.li key={x.id} layout initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.92 }} transition={{ duration: 0.3 }}>
                  <button type="button" onClick={() => show(x.id)}>
                    <Img src={`/img/speakers/${x.id}.webp`} alt="" loading="lazy" />
                    <b>{x.name}</b><span>{x.from}, {x.country}</span>
                  </button>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
      </section>
      <Dialog open={!!s} onClose={() => show(null)} label={s?.name}>
        {s && (
          <article className="person">
            <Img src={`/img/speakers/${s.id}.webp`} alt={s.name} />
            <div>
              <h2>{s.name}</h2>
              <p>{s.from}, {s.country}</p>
              {s.note && <p>{s.note}</p>}
              <ul className="slots">
                {appearances(s.id).map((a) => (
                  <li key={a.day + a.t}><span>January {12 + a.day}, {a.t}</span><b>{a.title}</b><em>{a.kind}</em></li>
                ))}
              </ul>
              <Link className="link" to={`/program?day=${appearances(s.id)[0].day}`}>See the program</Link>
            </div>
          </article>
        )}
      </Dialog>
    </>
  )
}
