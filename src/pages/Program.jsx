import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { motion } from 'motion/react'
import { AirplaneLanding, CalendarPlus, MapPin } from '@phosphor-icons/react'
import { Img } from '../components/Skeleton.jsx'
import { PageHead, Switch } from '../components/ui.jsx'
import { AGENDA, DAYS, ROOMS, SESSIONS, SESSION_THEMES, TRACK_INFO } from '../data/program.js'
import { speakerById } from '../data/people.js'
import { LINKS } from '../data/event.js'

function Speaker({ id }) {
  const s = speakerById[id]
  return (
    <Link className="mini" to={`/speakers?speaker=${id}`}>
      <Img src={`/img/speakers/${id}.webp`} alt="" loading="lazy" />
      <span><b>{s.name}</b>{s.from}, {s.country}</span>
    </Link>
  )
}

function Block({ day, block, audience }) {
  const tracks = audience === 'all' ? ['tot', 'ec'] : [audience]
  return (
    <div className={`block block-${tracks.length}`}>
      {tracks.map((tr) => (
        <div key={tr} className={`lane lane-${tr}`}>
          <p className="lane-name">For {TRACK_INFO[tr].short.toLowerCase()}</p>
          {SESSIONS.filter((s) => s.day === day && s.block === block && s.track === tr).map((s) => (
            <article key={s.t} className="session"><time>{s.t}</time><h4>{s.title}</h4><Speaker id={s.speaker} /></article>
          ))}
        </div>
      ))}
    </div>
  )
}

export default function Program() {
  const [params, setParams] = useSearchParams()
  const [audience, setAudience] = useState('all')
  const day = [1, 2, 3].includes(+params.get('day')) ? +params.get('day') : 1
  const info = DAYS[day - 1]
  const themes = SESSION_THEMES[day]

  return (
    <>
      <title>Program | S.E.E.D. 2027</title>
      <PageHead title="Program" seed={3}>
        <p>Workshops on the first and last day, the competition in the middle. All times are Bandung time (WIB, UTC+7).</p>
        <div className="actions"><a className="btn btn-sun" href={LINKS.calendar} target="_blank" rel="noreferrer"><CalendarPlus size={20} weight="bold" aria-hidden="true" /> Add to calendar</a></div>
      </PageHead>
      <section className="sec">
        <div className="wrap">
          <div className="prog-bar">
            <Switch id="day" label="Day" options={DAYS.map((d) => ({ id: d.id, label: `${d.weekday.slice(0, 3)}, ${d.date.replace('January', 'Jan')}` }))} value={day} onChange={(d) => setParams({ day: d }, { replace: true, preventScrollReset: true })} />
            {themes && <Switch id="aud" label="Show sessions for" options={[{ id: 'all', label: 'Everyone' }, { id: 'tot', label: 'Lecturers' }, { id: 'ec', label: 'Students' }]} value={audience} onChange={setAudience} />}
          </div>
          <motion.div key={day} initial={{ y: 16, opacity: 0.2 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.4 }}>
            <h2 className="prog-title">{info.name}</h2>
            {info.before && <p className="before"><AirplaneLanding size={22} weight="fill" aria-hidden="true" />{info.before}</p>}
            {themes && (
              <dl className="themes">
                {['tot', 'ec'].filter((t) => audience === 'all' || audience === t).map((t) => (
                  <div key={t} className={`theme theme-${t}`}><dt>{TRACK_INFO[t].long}</dt><dd><b>{themes[t].title}</b>Chaired by {themes[t].chair}</dd></div>
                ))}
              </dl>
            )}
            <ol className="agenda">
              {AGENDA[day].map((i) => (
                <li key={i.t} className={i.kind ?? ''}>
                  <time>{i.t}</time>
                  <div>
                    <h3>{i.title}</h3>
                    {i.text && <p>{i.text}</p>}
                    {i.speaker && <Speaker id={i.speaker} />}
                    {i.block && <Block day={day} block={i.block} audience={audience} />}
                  </div>
                </li>
              ))}
            </ol>
          </motion.div>
          {day === 2 && (
            <div className="rooms">
              <h2>Competition rooms</h2>
              <ul>
                {ROOMS.map((r) => (
                  <li key={r.name}><h3>{r.name}</h3><p className="room"><MapPin size={18} weight="fill" aria-hidden="true" />{r.venue}</p><p className="room-by">Chairs</p><ul>{r.chairs.map((c) => <li key={c}>{c}</li>)}</ul></li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
