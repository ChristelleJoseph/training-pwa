import { useEffect, useRef } from 'react'
import { weeks } from '../data/weeks'

export default function OverviewBar({ activeWeek, setActiveWeek, completed }) {
  const scrollRef = useRef(null)

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    const btn = el.children[activeWeek]
    if (btn) btn.scrollIntoView({ inline: 'center', behavior: 'smooth', block: 'nearest' })
  }, [activeWeek])

  return (
    <div className="tabs" ref={scrollRef}>
      {weeks.map((w, i) => {
        const totalW = w.days.reduce((acc, d) => {
          if (d.run && !isOff(d.run) && d.run !== 'RACEDAY') acc++
          if (d.lift && !isOff(d.lift)) acc++
          return acc
        }, 0)
        const doneW = w.days.reduce((acc, d, di) => {
          if (d.run && !isOff(d.run) && d.run !== 'RACEDAY' && completed[`${i}-${di}-run`]) acc++
          if (d.lift && !isOff(d.lift) && completed[`${i}-${di}-lift`]) acc++
          return acc
        }, 0)
        const allDone = totalW > 0 && doneW === totalW
        const tabClass = [
          'tab',
          w.race && 'race',
          i === activeWeek && 'active',
          allDone && 'complete',
        ].filter(Boolean).join(' ')
        return (
          <button
            key={i}
            className={tabClass}
            onClick={() => setActiveWeek(i)}
            aria-current={i === activeWeek ? 'page' : undefined}
          >
            W{w.n}{w.race ? ' 🏁' : ''}
          </button>
        )
      })}
    </div>
  )
}

function isOff(txt) { return !txt || txt.toLowerCase().startsWith('off') }
