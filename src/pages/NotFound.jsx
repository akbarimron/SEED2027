import { Link } from 'react-router'
import Sprout from '../components/Sprout.jsx'

export default function NotFound() {
  return (
    <section className="sec lost">
      <title>Page not found | S.E.E.D. 2027</title>
      <Sprout grow className="wait-mark" />
      <h1>Nothing has grown here yet</h1>
      <p>This page does not exist, or it has moved.</p>
      <Link className="btn btn-green" to="/">Back to the start</Link>
    </section>
  )
}
