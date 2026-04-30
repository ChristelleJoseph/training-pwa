import { weeks } from '../data/weeks'

function isOff(txt) { return !txt || txt.toLowerCase().startsWith('off') }

export default function StatsBar({ completed }) {
  // Total completable workouts across all weeks
  let totalRuns = 0
  let totalLifts = 0
  let doneRuns = 0
  let doneLifts = 0

  weeks.forEach((w, wi) => {
    w.days.forEach((d, di) => {
      if (d.run && !isOff(d.run) && d.run !== 'RACEDAY') {
        totalRuns++
        if (completed[`${wi}-${di}-run`]) doneRuns++
      }
      if (d.lift && !isOff(d.lift)) {
        totalLifts++
        if (completed[`${wi}-${di}-lift`]) doneLifts++
      }
    })
  })

  const totalWorkouts = totalRuns + totalLifts
  const doneWorkouts = doneRuns + doneLifts
  const pct = totalWorkouts ? Math.round((doneWorkouts / totalWorkouts) * 100) : 0

  return (
    <div className="stats-bar" role="region" aria-label="Training stats">
      <div className="stat-card">
        <div className="stat-icon">🏃</div>
        <div className="stat-value">{doneRuns}<span style={{ fontSize: 11, fontWeight: 500, color: 'var(--text-muted)' }}>/{totalRuns}</span></div>
        <div className="stat-label">Runs</div>
      </div>
      <div className="stat-card">
        <div className="stat-icon">🏋️</div>
        <div className="stat-value">{doneLifts}<span style={{ fontSize: 11, fontWeight: 500, color: 'var(--text-muted)' }}>/{totalLifts}</span></div>
        <div className="stat-label">Lifts</div>
      </div>
      <div className="stat-card">
        <div className="stat-icon">📊</div>
        <div className="stat-value">{pct}%</div>
        <div className="stat-label">Overall</div>
      </div>
    </div>
  )
}
