import { useDeferredValue, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, MagnifyingGlass } from '@phosphor-icons/react'
import { Img } from '../components/Skeleton.jsx'
import { Dialog, PageHead } from '../components/ui.jsx'
import Sprout from '../components/Sprout.jsx'
import teams from '../data/teams.json'

const UNIS = [...new Map(teams.map((t) => [t.uni, t.university])).entries()]
const haystack = (t) => [t.name, t.project, t.university, t.uni, t.blurb, ...t.members, ...t.supervisors].join(' ').toLowerCase()

const Photo = ({ team, large }) =>
  team.photo
    ? <Img src={`/img/teams/${team.photo}${large ? '' : '-sm'}.webp`} alt={`Team ${team.name}`} loading={large ? undefined : 'lazy'} style={large ? undefined : { objectPosition: `50% ${team.focus}%` }} />
    : <span className="no-photo"><Sprout /><span>Photo coming soon</span></span>

function TeamDetail({ team, go }) {
  return (
    <article className="team">
      <div className="team-photo"><Photo team={team} large /></div>
      <div className="team-info">
        <p className="team-cat">{team.category}</p>
        <h2>{team.name}</h2>
        <p className="team-project">{team.project}</p>
        <dl>
          <div><dt>Members</dt><dd><ul>{team.members.map((m) => <li key={m}>{m}{m === team.leader && <em>Leader</em>}</li>)}</ul></dd></div>
          <div><dt>{team.supervisors.length > 1 ? 'Supervisors' : 'Supervisor'}</dt><dd><ul>{team.supervisors.map((m) => <li key={m}>{m}</li>)}</ul></dd></div>
          <div><dt>From</dt><dd>{team.university}<br />{team.department}</dd></div>
        </dl>
        <h3>About the project</h3>
        <p>{team.blurb}</p>
        <div className="team-nav">
          <button type="button" className="btn btn-line" onClick={() => go(-1)}><ArrowLeft size={18} weight="bold" aria-hidden="true" /> Previous</button>
          <button type="button" className="btn btn-line" onClick={() => go(1)}>Next <ArrowRight size={18} weight="bold" aria-hidden="true" /></button>
        </div>
      </div>
    </article>
  )
}

export default function Teams() {
  const [params, setParams] = useSearchParams()
  const [uni, setUni] = useState('all')
  const [q, setQ] = useState('')
  const query = useDeferredValue(q.trim().toLowerCase())
  const list = useMemo(() => teams.filter((t) => (uni === 'all' || t.uni === uni) && (!query || haystack(t).includes(query))), [uni, query])
  const team = teams.find((t) => t.id === params.get('team'))
  const show = (id, replace = false) => setParams(id ? { team: id } : {}, { preventScrollReset: true, replace })
  const go = (step) => {
    const pool = list.length > 1 && list.some((t) => t.id === team.id) ? list : teams
    show(pool[(pool.findIndex((t) => t.id === team.id) + step + pool.length) % pool.length].id, true)
  }

  return (
    <>
      <title>Participants | S.E.E.D. 2027</title>
      <PageHead title="Participants" seed={6}><p>{teams.length} teams from {UNIS.length} universities. Open a team to meet its members and read about the project.</p></PageHead>
      <section className="sec">
        <div className="wrap">
          <div className="finder">
            <label className="search"><MagnifyingGlass size={20} weight="bold" aria-hidden="true" /><span className="sr">Search teams</span><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a team, project or name" /></label>
            <label className="pick"><span className="sr">University</span>
              <select value={uni} onChange={(e) => setUni(e.target.value)}>
                <option value="all">All universities</option>
                {UNIS.map(([id, name]) => <option key={id} value={id}>{name} ({teams.filter((t) => t.uni === id).length})</option>)}
              </select>
            </label>
            <p role="status">{list.length} {list.length === 1 ? 'team' : 'teams'}</p>
          </div>
          <ul className="teams">
            <AnimatePresence mode="popLayout" initial={false}>
              {list.map((t) => (
                <motion.li key={t.id} layout initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.3 }}>
                  <button type="button" onClick={() => show(t.id)}>
                    <span className="teams-photo"><Photo team={t} /></span>
                    <b>{t.name}</b>
                    <span className="teams-uni">{t.university}</span>
                    <span className="teams-blurb">{t.blurb}</span>
                  </button>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          {!list.length && (
            <div className="none"><p>No team matches “{q}”.</p><button type="button" className="btn btn-line" onClick={() => { setQ(''); setUni('all') }}>Show all teams</button></div>
          )}
        </div>
      </section>
      <Dialog open={!!team} onClose={() => show(null, true)} label={team ? `Team ${team.name}` : ''} className="dialog-team">
        {team && <TeamDetail key={team.id} team={team} go={go} />}
      </Dialog>
    </>
  )
}
