import { getDayDate, DAYS } from '../data/weeks'

function isOff(txt) { return !txt || txt.toLowerCase().startsWith('off') }
function isRace(txt) { return txt === 'RACEDAY' }

const TODAY = new Date()
TODAY.setHours(0, 0, 0, 0)

export default function WeekView({ week, weekIdx, isDone, toggleDone, onOpenDay, onEditWorkout, getEdit }) {
  return (
    <div className="days">
      {week.days.map((day, di) => {
        const date = getDayDate(week.n, di)
        const isToday = date.toDateString() === TODAY.toDateString()
        const isPast = date < TODAY

        const runOff = isOff(day.run)
        const liftOff = isOff(day.lift)
        const raceDay = isRace(day.run)
        const bothOff = runOff && liftOff

        const dayClass = [
          'day',
          isToday && 'today',
          isPast && !isToday && 'past',
        ].filter(Boolean).join(' ')

        return (
          <div
            key={`${weekIdx}-${di}`}
            className={dayClass}
            style={{ animationDelay: `${di * 40}ms` }}
          >
            <div
              className={`day-header${bothOff || raceDay ? ' no-border' : ''}`}
              onClick={() => onOpenDay(di)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter') onOpenDay(di) }}
            >
              <div>
                <div className="day-name">
                  {DAYS[di]}
                  {isToday && <span className="today-pill">Today</span>}
                </div>
                <div className="day-date">
                  {date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </div>
              </div>
              <span className="day-chevron">›</span>
            </div>

            {raceDay && (
              <div className="workout race">Race day! 🏁</div>
            )}

            {!raceDay && bothOff && (
              <div className="workout rest">Rest day — stretch, yoga, or foam roll</div>
            )}

            {!raceDay && !bothOff && (
              <div className="day-content">
                {!runOff && (
                  <WorkoutRow
                    type="run"
                    label="Run / Cardio"
                    original={day.run}
                    edit={getEdit(weekIdx, di, 'run')}
                    done={isDone(weekIdx, di, 'run')}
                    onToggle={() => toggleDone(weekIdx, di, 'run')}
                    onOpen={() => onOpenDay(di)}
                    onEdit={() => onEditWorkout(weekIdx, di, 'run')}
                  />
                )}
                {!liftOff && (
                  <WorkoutRow
                    type="lift"
                    label="Lift / Strength"
                    original={day.lift}
                    edit={getEdit(weekIdx, di, 'lift')}
                    done={isDone(weekIdx, di, 'lift')}
                    onToggle={() => toggleDone(weekIdx, di, 'lift')}
                    onOpen={() => onOpenDay(di)}
                    onEdit={() => onEditWorkout(weekIdx, di, 'lift')}
                  />
                )}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

function WorkoutRow({ type, label, original, edit, done, onToggle, onOpen, onEdit }) {
  const isEdited = !!edit
  const text = isEdited ? edit.text : original
  const notes = isEdited ? edit.notes : ''
  const color = type === 'run' ? 'var(--run-text)' : 'var(--lift-text)'

  return (
    <div className={`workout ${type}${done ? ' done-workout' : ''}`}>
      <div className="workout-body" onClick={onOpen}>
        <div className="workout-label">
          {label}
          {isEdited && <span className="edited-marker">✏️ EDITED</span>}
        </div>
        <div className="workout-text">{truncate(text, 110)}</div>
        {notes && <div className="workout-notes">{truncate(notes, 100)}</div>}
      </div>
      <div className="workout-actions">
        <button
          className={`check-btn${done ? ' done' : ''}`}
          style={{ color }}
          onClick={(e) => { e.stopPropagation(); onToggle() }}
          aria-label={`Mark ${label} ${done ? 'incomplete' : 'complete'}`}
        />
        <button
          className="edit-btn"
          onClick={(e) => { e.stopPropagation(); onEdit() }}
          aria-label={`Edit ${label}`}
          title="Edit workout"
        >
          ✏️
        </button>
      </div>
    </div>
  )
}

function truncate(txt, n) {
  if (!txt) return ''
  const first = txt.split('\n')[0]
  return first.length > n ? first.slice(0, n) + '…' : first
}
