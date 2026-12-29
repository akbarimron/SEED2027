import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { X } from '@phosphor-icons/react'
import Petals from './Petals.jsx'

export function PageHead({ title, children, seed = 0 }) {
  return (
    <header className="page-head">
      <div className="wrap page-head-in">
        <div>
          <h1>{title}</h1>
          <div className="page-head-text">{children}</div>
        </div>
        <Petals cols={4} rows={3} seed={seed} />
      </div>
    </header>
  )
}

/** Single-choice switch. `options`: [{ id, label }] */
export function Switch({ label, options, value, onChange, id }) {
  return (
    <div className="switch" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.id} type="button" aria-pressed={value === o.id} onClick={() => onChange(o.id)}>
          {value === o.id && <motion.span layoutId={`switch-${id}`} className="switch-mark" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
          <span>{o.label}</span>
        </button>
      ))}
    </div>
  )
}

/** Native dialog: focus trap, Escape and backdrop click come with it. */
export function Dialog({ open, onClose, label, className = '', children }) {
  const ref = useRef(null)
  useEffect(() => {
    const d = ref.current
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
    document.documentElement.classList.toggle('locked', open)
    return () => document.documentElement.classList.remove('locked')
  }, [open])
  return (
    <dialog ref={ref} className={`dialog ${className}`} aria-label={label} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      {open && (
        <div className="dialog-in">
          <button type="button" className="dialog-x" onClick={onClose} aria-label="Close"><X size={22} weight="bold" aria-hidden="true" /></button>
          {children}
        </div>
      )}
    </dialog>
  )
}

export function Rise({ as = 'div', delay = 0, children, ...rest }) {
  const Tag = motion[as]
  return (
    <Tag initial={{ y: 28 }} whileInView={{ y: 0 }} viewport={{ once: true, margin: '0px 0px -8% 0px' }} transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }} {...rest}>
      {children}
    </Tag>
  )
}

export const initials = (name) =>
  name.replace(/\b(Prof|Dr|Dra|apt|rer|nat|Drs)\.?\s*/gi, '').split(',')[0].trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join('')
