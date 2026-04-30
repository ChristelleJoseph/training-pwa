import { useEffect, useState, useRef } from 'react'
import { DAYS, getDayDate } from '../data/weeks'

export default function EditWorkoutModal({
  week,
  weekIdx,
  dayIdx,
  type,            // 'run' | 'lift'
  originalText,
  currentEdit,     // { text, notes } | null
  onSave,
  onReset,
  onClose,
}) {
  const date = getDayDate(week.n, dayIdx)
  const [text, setText] = useState(currentEdit?.text ?? originalText ?? '')
  const [notes, setNotes] = useState(currentEdit?.notes ?? '')
  const textareaRef = useRef(null)

  useEffect(() => {
    const handle = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handle)
    document.body.style.overflow = 'hidden'
    // Auto-focus the textarea on mobile-friendly delay
    const t = setTimeout(() => textareaRef.current?.focus(), 150)
    return () => {
      document.removeEventListener('keydown', handle)
      document.body.style.overflow = ''
      clearTimeout(t)
    }
  }, [])

  function handleSave() {
    const trimmed = text.trim()
    const trimmedNotes = notes.trim()
    if (!trimmed && !trimmedNotes) {
      // Empty edit = reset
      onReset()
      onClose()
      return
    }
    onSave({ text: trimmed || originalText, notes: trimmedNotes })
    onClose()
  }

  function handleReset() {
    onReset()
    onClose()
  }

  const isEdited = !!currentEdit
  const typeLabel = type === 'run' ? 'Run / Cardio' : 'Lift / Strength'

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
      role="dialog"
      aria-modal="true"
      aria-label={`Edit ${typeLabel} workout`}
    >
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="modal-handle"><div /></div>

        <div className="modal-header">
          <div>
            <div className="modal-eyebrow">
              ✏️ Edit · Week {week.n} · {DAYS[dayIdx]}
            </div>
            <div className="modal-title">{typeLabel}</div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>
              {date.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
            </div>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
        </div>

        <div className="modal-body">
          <div className="edit-form">
            <div className="edit-field">
              <div className="edit-original-label">Original plan</div>
              <div className="edit-original">{originalText || '—'}</div>
            </div>

            <div className="edit-field">
              <label className="edit-label" htmlFor="edit-text">What I actually did</label>
              <textarea
                id="edit-text"
                ref={textareaRef}
                className="edit-textarea"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="e.g. 2MI Easy instead of 3MI"
              />
            </div>

            <div className="edit-field">
              <label className="edit-label" htmlFor="edit-notes">Notes (optional)</label>
              <textarea
                id="edit-notes"
                className="edit-textarea notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="How did it feel? Pace, energy, anything to remember…"
              />
            </div>

            <div className="edit-actions">
              {isEdited && (
                <button
                  className="btn btn-danger"
                  onClick={handleReset}
                  aria-label="Reset to original plan"
                  title="Reset to original plan"
                >
                  ↺
                </button>
              )}
              <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave}>Save</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
