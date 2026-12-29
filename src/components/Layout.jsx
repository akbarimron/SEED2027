import { Suspense, useEffect, useState } from 'react'
import { Link, NavLink, Outlet, ScrollRestoration, useLocation } from 'react-router'
import { motion, useScroll, useSpring } from 'motion/react'
import { ArrowUpRight, List, X } from '@phosphor-icons/react'
import Sprout from './Sprout.jsx'
import Garden from './Garden.jsx'
import Skeleton from './Skeleton.jsx'
import { CONTACTS, EVENT, LINKS, status } from '../data/event.js'

const NAV = [
  ['/competition', 'Competition'],
  ['/program', 'Program'],
  ['/speakers', 'Speakers'],
  ['/participants', 'Participants'],
  ['/committee', 'Committee'],
  ['/venue', 'Venue & hotels'],
]

function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { scrollYProgress } = useScroll()
  const grown = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })
  const { open: canRegister } = status()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', esc)
    return () => removeEventListener('keydown', esc)
  }, [open])

  return (
    <>
      <div className="organizers">
        <img src="/img/brand/organizers.webp" width="1626" height="156" alt="Universitas Pendidikan Indonesia, Sogang University, Scientists and Engineers Without Borders Korea, LUPIC, Fablab Edu" />
      </div>
      <header className={`site-head ${open ? 'is-open' : ''}`}>
        <div className="wrap site-head-in">
          <Link to="/" className="brand"><Sprout className="brand-mark" /><span>S.E.E.D. 2027</span></Link>
          <nav id="nav" className="nav" aria-label="Main">
            {NAV.map(([to, label]) => <NavLink key={to} to={to}>{label}</NavLink>)}
            <a href={LINKS.archive} target="_blank" rel="noreferrer">S.E.E.D. 2025 <ArrowUpRight size={14} weight="bold" aria-hidden="true" /></a>
          </nav>
          {canRegister && <a className="btn btn-green head-cta" href={LINKS.register} target="_blank" rel="noreferrer">Register</a>}
          <button type="button" className="menu-btn" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
            {open ? <X size={24} weight="bold" aria-hidden="true" /> : <List size={24} weight="bold" aria-hidden="true" />}
            <span className="sr">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
        <motion.div className="grow-bar" style={{ scaleX: grown }} aria-hidden="true" />
      </header>
    </>
  )
}

function Footer() {
  return (
    <footer className="site-foot">
      <Garden />
      <div className="foot-soil">
        <div className="wrap foot-grid">
          <div>
            <p className="foot-name">S.E.E.D. 2027</p>
            <p>{EVENT.tagline}</p>
            <p>{EVENT.dates}<br />{EVENT.venue}<br />{EVENT.address}</p>
          </div>
          <nav aria-label="Footer">
            <ul className="foot-links">
              {NAV.map(([to, label]) => <li key={to}><Link to={to}>{label}</Link></li>)}
              <li><a href={LINKS.guideline} target="_blank" rel="noreferrer">Competition guideline <ArrowUpRight size={14} weight="bold" aria-hidden="true" /></a></li>
              <li><a href={LINKS.archive} target="_blank" rel="noreferrer">S.E.E.D. 2025 archive <ArrowUpRight size={14} weight="bold" aria-hidden="true" /></a></li>
            </ul>
          </nav>
          <div>
            <h2 className="foot-h">Ask the committee</h2>
            <ul className="foot-contacts">
              {CONTACTS.map((c) => (
                <li key={c.wa}>
                  <b>{c.name}</b>
                  <span>{c.role}</span>
                  <a href={`https://wa.me/${c.wa}`} target="_blank" rel="noreferrer">WhatsApp {c.phone}</a>
                  {c.email && <a href={`mailto:${c.email}`}>{c.email}</a>}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function Layout() {
  const { pathname } = useLocation()
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" key={pathname} className="page">
        <Suspense fallback={<Skeleton path={pathname} />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <ScrollRestoration getKey={(l) => (l.key === 'default' ? l.pathname : l.key)} />
    </>
  )
}
