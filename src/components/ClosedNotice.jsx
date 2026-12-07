import { useEffect, useState } from 'react'
import './ClosedNotice.css'

const STORAGE_KEY = 'bsd-closed-notice-seen'

export default function ClosedNotice() {
  const [open, setOpen] = useState(() => {
    try {
      return sessionStorage.getItem(STORAGE_KEY) !== '1'
    } catch {
      return true
    }
  })

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  function close() {
    try {
      sessionStorage.setItem(STORAGE_KEY, '1')
    } catch {
      /* ignore */
    }
    setOpen(false)
  }

  if (!open) return null

  return (
    <div className="closed-notice" role="dialog" aria-modal="true" aria-labelledby="closed-notice-title">
      <div className="closed-notice__card">
        <p className="closed-notice__eyebrow">A note to visitors</p>
        <h2 id="closed-notice-title" className="closed-notice__title">
          BlueSignDrop is no longer in service
        </h2>
        <p className="closed-notice__body">
          We're no longer accepting campaigns, inventory, or sign orders. The site remains online
          as a record of how the service worked — if you're inspired to carry this idea forward,
          take whatever is useful.
        </p>
        <button type="button" className="closed-notice__button" onClick={close} autoFocus>
          Explore the site
        </button>
      </div>
    </div>
  )
}
