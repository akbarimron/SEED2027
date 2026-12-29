import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, ArrowUpRight, CalendarPlus, CaretDown } from '@phosphor-icons/react'
import Sprout from '../components/Sprout.jsx'
import { Img } from '../components/Skeleton.jsx'
import { Dialog, Rise, Switch } from '../components/ui.jsx'
import { ABOUT, ACTIVITIES, EVENT, LINKS, status } from '../data/event.js'
import { AGENDA, DAYS } from '../data/program.js'
import { WELCOME } from '../data/people.js'
import { COLLABORATORS, ORGANIZERS, SPONSORS } from '../data/logos.js'
import teams from '../data/teams.json'

function Countdown() {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])
  const left = Math.max(0, Date.parse(EVENT.start) - now)
  if (!left) return <p className="count-done">S.E.E.D. 2027 has started. See you in Bandung.</p>
  const parts = [['days', left / 864e5], ['hours', (left / 36e5) % 24], ['minutes', (left / 6e4) % 60], ['seconds', (left / 1e3) % 60]]
  return (
    <div className="count" role="timer" aria-label={`${Math.floor(left / 864e5)} days until the event starts`}>
      {parts.map(([unit, v]) => (
        <div key={unit} aria-hidden="true"><b>{String(Math.floor(v)).padStart(2, '0')}</b><span>{unit}</span></div>
      ))}
    </div>
  )
}

function Hero() {
  const s = status()
  return (
    <section className="hero">
      <div className="wrap hero-in">
        <div className="hero-copy">
          <h1>S.E.E.D.<br />2027</h1>
          <p className="hero-tag"><b>S</b>ustainable Ideas through <b>E</b>ducation, <b>E</b>ngineering, and <b>D</b>esign</p>
          <p className="hero-when">{EVENT.dates}<br />Universitas Pendidikan Indonesia, Bandung</p>
          <div className="actions">
            {s.open
              ? <a className="btn btn-sun" href={LINKS.register} target="_blank" rel="noreferrer">Register your team <ArrowUpRight size={18} weight="bold" aria-hidden="true" /></a>
              : <Link className="btn btn-sun" to="/participants">Meet the teams <ArrowRight size={18} weight="bold" aria-hidden="true" /></Link>}
            <Link className="btn btn-line" to="/competition">How it works</Link>
          </div>
        </div>
        <div className="hero-plant">
          <span className="sun" aria-hidden="true" />
          <Sprout grow sway title="The S.E.E.D. sprout growing from the soil" />
        </div>
      </div>
      <div className="ground">
        <div className="wrap ground-in">
          <Countdown />
          <div className="ground-note">
            <p><b>{s.notice}</b>{s.detail}</p>
            <a href={LINKS.calendar} target="_blank" rel="noreferrer"><CalendarPlus size={20} weight="bold" aria-hidden="true" /> Add to calendar</a>
          </div>
        </div>
      </div>
    </section>
  )
}

function About() {
  const [tab, setTab] = useState('why')
  const item = ABOUT.find((a) => a.id === tab)
  return (
    <section className="sec">
      <div className="wrap about">
        <div className="about-head">
          <h2>A small seed, a real solution</h2>
          <Switch id="about" label="About S.E.E.D." options={ABOUT} value={tab} onChange={setTab} />
        </div>
        <motion.div key={tab} className="about-body" initial={{ y: 14, opacity: 0.2 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.35 }}>
          {item.body?.map((p) => <p key={p} className="lead">{p}</p>)}
          {item.points && <dl className="points">{item.points.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>}
        </motion.div>
      </div>
    </section>
  )
}

function Activities() {
  const [open, setOpen] = useState('capstone')
  return (
    <section className="sec sec-forest">
      <div className="wrap acts">
        <h2>Two competitions and a lecture series</h2>
        <ul className="acts-list">
          {ACTIVITIES.map((a) => {
            const on = open === a.id
            return (
              <li key={a.id} className={on ? 'on' : ''}>
                <h3><button type="button" aria-expanded={on} aria-controls={`act-${a.id}`} onClick={() => setOpen(on ? null : a.id)}>{a.title}<CaretDown size={28} weight="bold" aria-hidden="true" /></button></h3>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div id={`act-${a.id}`} className="acts-more" initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
                      <p>{a.text}</p>
                      <Link className="link" to={a.to}>{a.cta} <ArrowRight size={18} weight="bold" aria-hidden="true" /></Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

const HIGHLIGHTS = { 1: ['14:30–15:30', '19:00–19:30', '19:30–20:00'], 2: ['10:00–12:00', '15:30–17:30', '20:20–20:50'], 3: ['09:30–10:30', '10:50–11:50', '12:50–13:00'] }

function ThreeDays() {
  return (
    <section className="sec">
      <div className="wrap">
        <h2>Three days in Bandung</h2>
        <div className="days">
          {DAYS.map((d) => (
            <Link key={d.id} to={`/program?day=${d.id}`} className={`day day-${d.id}`}>
              <span className="day-date">{d.weekday}, {d.date}</span>
              <h3>{d.name}</h3>
              <ul>{AGENDA[d.id].filter((i) => HIGHLIGHTS[d.id].includes(i.t)).map((i) => <li key={i.t}><time>{i.t.slice(0, 5)}</time>{i.title}</li>)}</ul>
              <span className="link">Full day <ArrowRight size={18} weight="bold" aria-hidden="true" /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function TeamsRail() {
  const shown = teams.filter((t) => t.photo)
  return (
    <section className="sec sec-tight rail-sec">
      <div className="wrap rail-head">
        <h2>{teams.length} teams are already growing something</h2>
        <Link className="btn btn-line" to="/participants">See every team</Link>
      </div>
      <ul className="rail" tabIndex={0} aria-label="Participating teams">
        {shown.map((t) => (
          <li key={t.id}>
            <Link to={`/participants?team=${t.id}`}>
              <Img src={`/img/teams/${t.photo}-sm.webp`} alt="" loading="lazy" style={{ objectPosition: `50% ${t.focus}%` }} />
              <b>{t.name}</b>
              <span>{t.university}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Welcome() {
  const [id, setId] = useState(null)
  const m = WELCOME.find((w) => w.id === id)
  return (
    <section className="sec">
      <div className="wrap">
        <h2>Welcome</h2>
        <div className="welcome">
          {WELCOME.map((w) => (
            <Rise as="article" key={w.id}>
              <Img src={`/img/speakers/${w.photo}.webp`} alt={w.name} loading="lazy" style={{ objectPosition: w.focus }} />
              <div>
                <blockquote>{w.quote}</blockquote>
                <p className="who"><b>{w.name}</b>{w.role}</p>
                <button type="button" className="link" onClick={() => setId(w.id)}>Read the full message <ArrowRight size={18} weight="bold" aria-hidden="true" /></button>
              </div>
            </Rise>
          ))}
        </div>
      </div>
      <Dialog open={!!m} onClose={() => setId(null)} label={m ? `Message from ${m.name}` : ''} className="dialog-letter">
        {m && (
          <article className="letter">
            <h2>Welcome to S.E.E.D. 2027</h2>
            {m.letter.map((p, i) => typeof p === 'string' ? <p key={i}>{p}</p> : p.h ? <h3 key={i}>{p.h}</h3> : <ul key={i}>{p.li.map((l) => <li key={l}>{l}</li>)}</ul>)}
            <p className="who"><b>{m.name}</b>{m.role}<br />December 2026</p>
          </article>
        )}
      </Dialog>
    </section>
  )
}

function Archive() {
  return (
    <section className="archive">
      <a className="wrap" href={LINKS.archive} target="_blank" rel="noreferrer">
        <h2>See S.E.E.D. 2025</h2>
        <p>The first edition, held on July 17, 2025 at Sanata Dharma University, Yogyakarta.</p>
        <span className="link">Open the 2025 site <ArrowUpRight size={18} weight="bold" aria-hidden="true" /></span>
      </a>
    </section>
  )
}

const POSTER = 'Poster of the S.E.E.D. Indonesia 2027 Capstone Design and Science Project Competition, with who can join, the timeline, the venue and the contacts'

function Join() {
  const s = status()
  const [zoom, setZoom] = useState(false)
  return (
    <section className="join">
      <div className="wrap join-in">
        <div>
          <h2>Planting sustainable ideas. Growing ASEAN impact.</h2>
          <p><b>{s.notice}.</b> {s.detail}.</p>
          <div className="actions">
            {s.open && <a className="btn btn-green" href={LINKS.register} target="_blank" rel="noreferrer">Open the registration form <ArrowUpRight size={18} weight="bold" aria-hidden="true" /></a>}
            <a className="btn btn-line" href={LINKS.guideline} target="_blank" rel="noreferrer">Read the guideline <ArrowUpRight size={18} weight="bold" aria-hidden="true" /></a>
          </div>
        </div>
        <button type="button" className="poster" onClick={() => setZoom(true)} aria-label="Open the competition poster in full size">
          <Img src="/img/poster-800.webp" width="800" height="1132" alt={POSTER} loading="lazy" />
        </button>
      </div>
      <Dialog open={zoom} onClose={() => setZoom(false)} label="Competition poster" className="dialog-poster">
        <Img src="/img/poster.webp" width="1131" height="1600" alt={POSTER} />
      </Dialog>
    </section>
  )
}

const Logo = ({ id, name, w, h, alt = name }) => <Img src={`/img/logos/${id}.webp`} width={w} height={h} alt={alt} loading="lazy" style={{ '--w': w }} />

function Backers() {
  return (
    <section className="backers">
      <div className="wrap">
        {[['sponsors', 'Sponsored by', SPONSORS], ['organizers', <>Organized and <span>co-organized</span> by</>, ORGANIZERS]].map(([id, title, list]) => (
          <div className="backers-row" key={id}>
            <h2>{title}</h2>
            <ul className="marks">{list.map((l) => <li key={l.id}><Logo {...l} /></li>)}</ul>
          </div>
        ))}
        <div className="backers-row">
          <h2>Collaborating universities</h2>
          <ul className="seals">{COLLABORATORS.map((l) => <li key={l.id}><Logo {...l} /></li>)}</ul>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <title>S.E.E.D. 2027 | Student competition in Bandung, January 13–15</title>
      <Hero />
      <About />
      <Welcome />
      <Activities />
      <ThreeDays />
      <TeamsRail />
      <Archive />
      <Join />
      <Backers />
    </>
  )
}
