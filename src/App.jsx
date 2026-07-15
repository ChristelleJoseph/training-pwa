import { useState, useEffect, useRef } from 'react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import { weeks } from './data/weeks'
import WeekView from './components/WeekView'
import DayModal from './components/DayModal'
import OverviewBar from './components/OverviewBar'
import StatsBar from './components/StatsBar'
import EditWorkoutModal from './components/EditWorkoutModal'

export default function App() {
  const [activeWeek, setActiveWeek] = useState(0)
  const [completed, setCompleted] = useState(() => {
    try { return JSON.parse(localStorage.getItem('completed') || '{}') }
    catch { return {} }
  })
  const [workoutEdits, setWorkoutEdits] = useState(() => {
    try { return JSON.parse(localStorage.getItem('workoutEdits') || '{}') }
    catch { return {} }
  })
  const [modal, setModal] = useState(null) // { weekIdx, dayIdx }
  const [editTarget, setEditTarget] = useState(null) // { weekIdx, dayIdx, type }
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme')
    if (saved === 'light' || saved === 'dark' || saved === 'pastel') return saved
    // First visit: default to system preference
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  useEffect(() => {
    localStorage.setItem('theme', theme)
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const themeOrder = ['light', 'dark', 'pastel']
  const themeIcon = { light: '☀️', dark: '🌙', pastel: '🌸' }
  function cycleTheme() {
    const i = themeOrder.indexOf(theme)
    setTheme(themeOrder[(i + 1) % themeOrder.length])
  }

  useEffect(() => {
    localStorage.setItem('completed', JSON.stringify(completed))
  }, [completed])

  useEffect(() => {
    localStorage.setItem('workoutEdits', JSON.stringify(workoutEdits))
  }, [workoutEdits])

  function toggleDone(weekIdx, dayIdx, type) {
    const key = `${weekIdx}-${dayIdx}-${type}`
    const wasDone = !!completed[key]
    setCompleted(prev => {
      const next = { ...prev, [key]: !prev[key] }
      // After completing, check if this finishes the week → confetti
      if (!wasDone) {
        queueMicrotask(() => maybeCelebrate(weekIdx, next))
      }
      return next
    })
  }

  const [confettiKey, setConfettiKey] = useState(0)
  const celebratedRef = useRef(new Set())

  function maybeCelebrate(weekIdx, completedMap) {
    const w = weeks[weekIdx]
    let total = 0, done = 0
    w.days.forEach((d, di) => {
      if (d.run && !isOff(d.run) && d.run !== 'RACEDAY') { total++; if (completedMap[`${weekIdx}-${di}-run`]) done++ }
      if (d.lift && !isOff(d.lift)) { total++; if (completedMap[`${weekIdx}-${di}-lift`]) done++ }
    })
    if (total > 0 && done === total && !celebratedRef.current.has(weekIdx)) {
      celebratedRef.current.add(weekIdx)
      setConfettiKey(k => k + 1)
    }
  }

  function isDone(weekIdx, dayIdx, type) {
    return !!completed[`${weekIdx}-${dayIdx}-${type}`]
  }

  function getEdit(weekIdx, dayIdx, type) {
    return workoutEdits[`${weekIdx}-${dayIdx}-${type}`] || null
  }

  function saveEdit(weekIdx, dayIdx, type, value) {
    const key = `${weekIdx}-${dayIdx}-${type}`
    setWorkoutEdits(prev => ({ ...prev, [key]: value }))
  }

  function resetEdit(weekIdx, dayIdx, type) {
    const key = `${weekIdx}-${dayIdx}-${type}`
    setWorkoutEdits(prev => {
      const next = { ...prev }
      delete next[key]
      return next
    })
  }

  function openEditModal(weekIdx, dayIdx, type) {
    setEditTarget({ weekIdx, dayIdx, type })
  }

  // Swipe navigation
  const touchStartX = useRef(null)
  const touchStartY = useRef(null)
  function handleTouchStart(e) {
    touchStartX.current = e.touches[0].clientX
    touchStartY.current = e.touches[0].clientY
  }
  function handleTouchEnd(e) {
    if (touchStartX.current == null) return
    const dx = e.changedTouches[0].clientX - touchStartX.current
    const dy = e.changedTouches[0].clientY - touchStartY.current
    touchStartX.current = null
    touchStartY.current = null
    // Require horizontal dominance and minimum distance
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return
    if (dx < 0 && activeWeek < weeks.length - 1) setActiveWeek(activeWeek + 1)
    else if (dx > 0 && activeWeek > 0) setActiveWeek(activeWeek - 1)
  }

  const week = weeks[activeWeek]

  // Count total completable workouts for this week
  const totalWorkouts = week.days.reduce((acc, d) => {
    if (d.run && !isOff(d.run) && d.run !== 'RACEDAY') acc++
    if (d.lift && !isOff(d.lift)) acc++
    return acc
  }, 0)
  const doneWorkouts = week.days.reduce((acc, d, di) => {
    if (d.run && !isOff(d.run) && d.run !== 'RACEDAY' && isDone(activeWeek, di, 'run')) acc++
    if (d.lift && !isOff(d.lift) && isDone(activeWeek, di, 'lift')) acc++
    return acc
  }, 0)

  // For edit modal — get original text from base data
  let editOriginal = ''
  if (editTarget) {
    const baseDay = weeks[editTarget.weekIdx].days[editTarget.dayIdx]
    editOriginal = editTarget.type === 'run' ? baseDay.run : baseDay.lift
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-row">
          <div>
            <h1>Training Plan</h1>
            <div className="subtitle">13-week hybrid training plan</div>
          </div>
          <button
            className="theme-toggle"
            onClick={cycleTheme}
            aria-label={`Theme: ${theme}. Tap to change.`}
            title={`Theme: ${theme}`}
          >
            {themeIcon[theme]}
          </button>
        </div>
      </header>

      <StatsBar completed={completed} />

      <OverviewBar
        weeks={weeks}
        activeWeek={activeWeek}
        setActiveWeek={setActiveWeek}
        completed={completed}
      />

      <div className="week-info">
        <div className="row">
          <h2>Week {week.n}</h2>
          <span className="miles">{week.miles}</span>
        </div>
        {week.race && <span className="race-badge">⭐ Race week</span>}
        {totalWorkouts > 0 && (
          <div className="week-progress">
            <div className="week-progress-row">
              <span>Week progress</span>
              <span>{doneWorkouts} / {totalWorkouts} workouts</span>
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${totalWorkouts ? (doneWorkouts / totalWorkouts) * 100 : 0}%` }}
              />
            </div>
          </div>
        )}
      </div>

      <div onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
        <WeekView
          key={activeWeek}
          week={week}
          weekIdx={activeWeek}
          isDone={isDone}
          toggleDone={toggleDone}
          onOpenDay={(dayIdx) => setModal({ weekIdx: activeWeek, dayIdx })}
          onEditWorkout={openEditModal}
          getEdit={getEdit}
        />
      </div>

      <div className="swipe-hint">← swipe to change weeks →</div>

      {modal && (
        <DayModal
          week={weeks[modal.weekIdx]}
          weekIdx={modal.weekIdx}
          dayIdx={modal.dayIdx}
          isDone={isDone}
          toggleDone={toggleDone}
          onClose={() => setModal(null)}
          getEdit={getEdit}
          onEditWorkout={openEditModal}
        />
      )}

      {editTarget && (
        <EditWorkoutModal
          week={weeks[editTarget.weekIdx]}
          weekIdx={editTarget.weekIdx}
          dayIdx={editTarget.dayIdx}
          type={editTarget.type}
          originalText={editOriginal}
          currentEdit={getEdit(editTarget.weekIdx, editTarget.dayIdx, editTarget.type)}
          onSave={(value) => saveEdit(editTarget.weekIdx, editTarget.dayIdx, editTarget.type, value)}
          onReset={() => resetEdit(editTarget.weekIdx, editTarget.dayIdx, editTarget.type)}
          onClose={() => setEditTarget(null)}
        />
      )}

      <div className="footer">Built with Copilot · Christelle J</div>
      {confettiKey > 0 && <Confetti key={confettiKey} />}
      <SpeedInsights />
    </div>
  )
}

function Confetti() {
  const pieces = Array.from({ length: 60 })
  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((_, i) => {
        const left = Math.random() * 100
        const delay = Math.random() * 0.4
        const duration = 2.4 + Math.random() * 1.2
        const rotate = Math.random() * 360
        const colors = ['#f87171', '#fbbf24', '#34d399', '#60a5fa', '#a78bfa', '#f472b6']
        const bg = colors[i % colors.length]
        return (
          <span
            key={i}
            className="confetti-piece"
            style={{
              left: `${left}%`,
              background: bg,
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
              transform: `rotate(${rotate}deg)`,
            }}
          />
        )
      })}
    </div>
  )
}

function isOff(txt) {
  return !txt || txt.toLowerCase().startsWith('off')
}
