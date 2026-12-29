import { useSearchParams } from 'react-router'
import { motion } from 'motion/react'
import { ArrowUpRight, Certificate, Check, Medal, Plus } from '@phosphor-icons/react'
import { PageHead, Switch } from '../components/ui.jsx'
import { AWARDS, FEES, RULES, SPECS, TERMS, TRACKS } from '../data/competition.js'
import { LINKS, STAGES, status } from '../data/event.js'

const OPTIONS = [
  { id: 'capstone', label: 'Capstone Design' },
  { id: 'science', label: 'Science Project, university' },
  { id: 'school', label: 'Science Project, high school' },
]

export default function Competition() {
  const [params, setParams] = useSearchParams()
  const id = TRACKS.some((t) => t.id === params.get('track')) ? params.get('track') : 'capstone'
  const track = TRACKS.find((t) => t.id === id)
  const s = status()

  return (
    <>
      <title>Competition | S.E.E.D. 2027</title>
      <PageHead title="Competition" seed={1}>
        <p>Work in a team of two or three, solve a sustainability problem, and present it to judges from Korea and Indonesia.</p>
        <div className="actions">
          {s.open && <a className="btn btn-sun" href={LINKS.register} target="_blank" rel="noreferrer">Register your team <ArrowUpRight size={18} weight="bold" aria-hidden="true" /></a>}
          <a className="btn btn-line-light" href={LINKS.guideline} target="_blank" rel="noreferrer">Full guideline <ArrowUpRight size={18} weight="bold" aria-hidden="true" /></a>
        </div>
      </PageHead>

      <section className="sec">
        <div className="wrap">
          <h2>Pick your category</h2>
          <Switch id="track" label="Competition category" options={OPTIONS} value={id} onChange={(track) => setParams({ track }, { replace: true, preventScrollReset: true })} />
          <motion.div key={id} className="track" initial={{ y: 16, opacity: 0.2 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.4 }}>
            <div className="track-lead">
              <p className="track-q">“{track.question}”</p>
              <p className="lead">{track.text}</p>
              <p><b>Main focus:</b> {track.focus}</p>
              <ul className="tags">{track.scope.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div className="track-side">
              <h3>How it is scored</h3>
              <ul className="rubric">
                {track.rubric.map(([name, w]) => (
                  <li key={name}><span>{name}</span><b>{w}%</b><i><motion.em initial={{ scaleX: 0 }} animate={{ scaleX: w / 25 }} transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }} /></i></li>
                ))}
              </ul>
            </div>
            <div className="track-lists">
              <div><h3>Who can join</h3><ul className="checks">{RULES[id === 'school' ? 'school' : 'university'].map((x) => <li key={x}><Check size={18} weight="bold" aria-hidden="true" />{x}</li>)}</ul></div>
              <div><h3>Send when you register</h3><ul className="checks">{track.register.map((x) => <li key={x}><Check size={18} weight="bold" aria-hidden="true" />{x}</li>)}</ul></div>
              <div><h3>Bring to the final</h3><ul className="checks">{track.final.map((x) => <li key={x}><Check size={18} weight="bold" aria-hidden="true" />{x}</li>)}</ul></div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="sec sec-sprout">
        <div className="wrap">
          <h2>Key dates</h2>
          <ol className="stages">
            {STAGES.map((st, i) => (
              <li key={st.id} className={i < s.stage ? 'past' : i === s.stage ? 'now' : ''} aria-current={i === s.stage ? 'step' : undefined}>
                <span className="stage-leaf" aria-hidden="true" />
                <time>{st.dates}</time>
                <h3>{st.title}</h3>
                <p>{st.text}</p>
                {i === s.stage && <p className="stage-now">{s.notice}</p>}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <div>
            <h2>Awards</h2>
            <p>Each category has its own set of awards.</p>
            <ul className="awards">
              {AWARDS.map((a) => (
                <li key={a.id} className={`award award-${a.id}`}>
                  {a.id === 'finalist' || a.id === 'mention' ? <Certificate size={34} weight="fill" aria-hidden="true" /> : <Medal size={34} weight="fill" aria-hidden="true" />}
                  <h3>{a.name}</h3><span>{a.teams}</span><p>{a.gets}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Registration fee</h2>
            <ul className="fees">
              {FEES.map((f) => <li key={f.who}><h3>{f.who}</h3><p className="fee"><b>{f.price}</b> {f.unit}</p><p>{f.text}</p></li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="sec sec-tight">
        <div className="wrap split split-wide">
          <div>
            <h2>Document requirements</h2>
            {SPECS.map((x, i) => (
              <details key={x.title} className="fold" open={i === 0}>
                <summary>{x.title}<Plus size={20} weight="bold" aria-hidden="true" /></summary>
                <dl className="spec">{x.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              </details>
            ))}
          </div>
          <div>
            <h2>Terms and conditions</h2>
            {TERMS.map(([t, items]) => (
              <details key={t} className="fold">
                <summary>{t}<Plus size={20} weight="bold" aria-hidden="true" /></summary>
                <ul>{items.map((x) => <li key={x}>{x}</li>)}</ul>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
