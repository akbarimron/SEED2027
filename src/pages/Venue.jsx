import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, MapPin, Star } from '@phosphor-icons/react'
import { Img } from '../components/Skeleton.jsx'
import { PageHead, Switch } from '../components/ui.jsx'
import { EVENT, LINKS } from '../data/event.js'
import { HOTELS, HOTELS_CHECKED, PLACES, ROUTES } from '../data/travel.js'

const rupiah = (n) => `Rp${(Math.round(n / 1000) * 1000).toLocaleString('id-ID')}`
const away = ({ metres: m, area = 'Setiabudhi area' }) => (m ? (m < 1000 ? `${m} m from UPI` : `${(m / 1000).toFixed(1)} km from UPI`) : area)
const SORT = {
  near: (a, b) => (a.metres ?? 1e6) - (b.metres ?? 1e6),
  price: (a, b) => a.price - b.price,
  rating: (a, b) => b.rating - a.rating,
}

export default function Venue() {
  const [from, setFrom] = useState('cgk')
  const [sort, setSort] = useState('near')
  const route = ROUTES.find((r) => r.id === from)
  const hotels = [...HOTELS].sort(SORT[sort])

  return (
    <>
      <title>Venue and hotels | S.E.E.D. 2027</title>
      <PageHead title="Venue and hotels" seed={7}>
        <p>{EVENT.venue}<br />{EVENT.address}</p>
        <div className="actions"><a className="btn btn-sun" href={LINKS.map} target="_blank" rel="noreferrer"><MapPin size={20} weight="fill" aria-hidden="true" /> Open in Google Maps</a></div>
      </PageHead>

      <section className="sec">
        <div className="wrap">
          <h2>Where it happens</h2>
          <ul className="places">
            {PLACES.map((p) => <li key={p.photo}><Img src={`/img/venue/${p.photo}.webp`} alt={p.name} loading="lazy" /><p><b>{p.name}</b>{p.note}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="sec sec-sprout">
        <div className="wrap getting">
          <div>
            <h2>Getting to UPI</h2>
            <Switch id="from" label="Where are you coming from?" options={ROUTES} value={from} onChange={setFrom} />
            <motion.div key={from} initial={{ y: 14, opacity: 0.2 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.35 }}>
              <p className="route-time">{route.time}</p>
              <ol className="route">{route.steps.map((s) => <li key={s}>{s}</li>)}</ol>
              <a className="link" href={route.map} target="_blank" rel="noreferrer">{route.mapLabel} on Google Maps <ArrowUpRight size={18} weight="bold" aria-hidden="true" /></a>
            </motion.div>
            <p className="note">Jl. Setiabudhi is busy at rush hour and on weekends. Allow 15–30 extra minutes.</p>
          </div>
          <iframe className="sk" title="Map of FPMIPA A, Universitas Pendidikan Indonesia" src={LINKS.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </section>

      <section className="sec" id="hotels">
        <div className="wrap">
          <div className="hotel-head">
            <h2>Hotels nearby</h2>
            <Switch id="hotels" label="Sort hotels" options={[{ id: 'near', label: 'Closest' }, { id: 'price', label: 'Lowest price' }, { id: 'rating', label: 'Highest rating' }]} value={sort} onChange={setSort} />
          </div>
          <ul className="hotels">
            <AnimatePresence initial={false}>
              {hotels.map((h) => (
                <motion.li key={h.name} layout transition={{ type: 'spring', stiffness: 380, damping: 38 }}>
                  <div className="hotel-name"><h3>{h.name}</h3><p>{h.stars ? `${h.stars}-star hotel` : 'Hotel'}, {away(h)}</p></div>
                  <p className="hotel-rate"><Star size={18} weight="fill" aria-hidden="true" /><b>{h.rating}</b> ({h.reviews} reviews)</p>
                  <p className="hotel-perks">{h.perks.join(', ')}</p>
                  <p className="hotel-price"><b>{rupiah(h.price)}</b> per night</p>
                  <a className="btn btn-line" href={h.map} target="_blank" rel="noreferrer" aria-label={`${h.name} on Google Maps`}>Maps <ArrowUpRight size={16} weight="bold" aria-hidden="true" /></a>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          <p className="note">Lowest prices and ratings on Google Hotels for January 13–15, 2027, two guests, checked on {HOTELS_CHECKED}. They change often, so check again before you book.</p>
        </div>
      </section>
    </>
  )
}
