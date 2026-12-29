import { PageHead, Rise, initials } from '../components/ui.jsx'
import { COMMITTEE } from '../data/people.js'

const TONES = ['green', 'leaf', 'soil']

export default function Committee() {
  let n = 0
  return (
    <>
      <title>Committee | S.E.E.D. 2027</title>
      <PageHead title="Organizing committee" seed={4}><p>Lecturers and researchers from Indonesia and Korea run S.E.E.D. 2027 together.</p></PageHead>
      <section className="sec">
        <div className="wrap groups">
          {COMMITTEE.map((g) => (
            <section key={g.group} className="group">
              <h2>{g.group}</h2>
              <ul>
                {g.people.map(([name, from]) => (
                  <Rise as="li" key={name}><span className={`badge badge-${TONES[n++ % 3]}`} aria-hidden="true">{initials(name)}</span><span><b>{name}</b>{from}</span></Rise>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>
    </>
  )
}
