import { useEffect } from 'react'
import { DAYS, getDayDate } from '../data/weeks'

function isOff(txt) { return !txt || txt.toLowerCase().startsWith('off') }

export default function DayModal({ week, weekIdx, dayIdx, isDone, toggleDone, onClose, getEdit, onEditWorkout }) {
  const day = week.days[dayIdx]
  const date = getDayDate(week.n, dayIdx)
  const runOff = isOff(day.run)
  const liftOff = isOff(day.lift)
  const isRace = day.run === 'RACEDAY'

  useEffect(() => {
    const handle = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handle)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handle)
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
      role="dialog"
      aria-modal="true"
      aria-label={`Week ${week.n} ${DAYS[dayIdx]} details`}
    >
      <div className="modal-sheet">
        <div className="modal-handle"><div /></div>

        <div className="modal-header">
          <div>
            <div className="modal-eyebrow">
              Week {week.n} · {DAYS[dayIdx]}
            </div>
            <div className="modal-title">
              {date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </div>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
        </div>

        <div className="modal-body">
          {isRace && (
            <div className="modal-race">
              <div className="icon">🏁</div>
              <div className="title">Race Day!</div>
              <div className="sub">All that training pays off today. Go get it!</div>
            </div>
          )}

          {!isRace && runOff && liftOff && (
            <div className="modal-rest">
              <div className="icon">💆</div>
              <div className="title">Rest Day</div>
              <div className="sub">Optional stretch, yoga, or foam roll.</div>
            </div>
          )}

          {!isRace && !runOff && (
            <WorkoutSection
              type="run"
              label="Run / Cardio"
              original={day.run}
              edit={getEdit(weekIdx, dayIdx, 'run')}
              done={isDone(weekIdx, dayIdx, 'run')}
              onToggle={() => toggleDone(weekIdx, dayIdx, 'run')}
              onEdit={() => onEditWorkout(weekIdx, dayIdx, 'run')}
            />
          )}

          {!isRace && !liftOff && (
            <WorkoutSection
              type="lift"
              label="Lift / Strength"
              original={day.lift}
              edit={getEdit(weekIdx, dayIdx, 'lift')}
              done={isDone(weekIdx, dayIdx, 'lift')}
              onToggle={() => toggleDone(weekIdx, dayIdx, 'lift')}
              onEdit={() => onEditWorkout(weekIdx, dayIdx, 'lift')}
            />
          )}
        </div>
      </div>
    </div>
  )
}

function WorkoutSection({ type, label, original, edit, done, onToggle, onEdit }) {
  const isEdited = !!edit
  const text = isEdited ? edit.text : original
  const notes = isEdited ? edit.notes : ''

  return (
    <div className={`workout-section ${type}`}>
      <div className="workout-section-head">
        <div className="workout-section-label">
          {label}
          {isEdited && <span className="edited-marker">✏️ EDITED</span>}
        </div>
        <div className="workout-section-actions">
          <button className="modal-edit-btn" onClick={onEdit} aria-label={`Edit ${label}`}>
            ✏️ Edit
          </button>
          <button
            className={`modal-mark-btn${done ? ' done' : ''}`}
            onClick={onToggle}
          >
            {done ? <span>✓ Done!</span> : 'Mark done'}
          </button>
        </div>
      </div>
      <div className="workout-section-text">{text}</div>
      {notes && (
        <div className="workout-section-notes">
          <strong style={{ fontStyle: 'normal', fontWeight: 700, marginRight: 4 }}>Notes:</strong>
          {notes}
        </div>
      )}
    </div>
  )
}
