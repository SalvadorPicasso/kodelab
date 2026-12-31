import { useEffect, useMemo, useRef, useState } from 'react'
import { CHALLENGES, TRACKS, type TrackId } from '../data/curriculum'

interface SearchModalProps {
  open: boolean
  onClose: () => void
  onSelectChallenge: (trackId: TrackId, challengeId: string) => void
  completedIds: string[]
}

export function SearchModal({ open, onClose, onSelectChallenge, completedIds }: SearchModalProps) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement | null>(null)
  const triggerRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!open) return
    triggerRef.current = document.activeElement as HTMLElement | null
    setQuery('')
    const timer = window.setTimeout(() => inputRef.current?.focus(), 0)

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', onKeyDown)
      triggerRef.current?.focus()
    }
  }, [open, onClose])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return CHALLENGES.filter((ch) => {
      const track = TRACKS.find((t) => t.id === ch.trackId)
      if (!q) return true
      return (
        ch.title.toLowerCase().includes(q) ||
        ch.chapter.toLowerCase().includes(q) ||
        ch.summary.toLowerCase().includes(q) ||
        (track?.name.toLowerCase().includes(q) ?? false) ||
        (track?.category.toLowerCase().includes(q) ?? false)
      )
    })
  }, [query])

  if (!open) return null

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modal-card" role="dialog" aria-modal="true" aria-labelledby="search-modal-title">
        <div className="modal-header">
          <h2 id="search-modal-title" style={{ fontSize: '18px' }}>
            Cari 30 Misi Coding
          </h2>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>
            Tutup (Esc)
          </button>
        </div>

        <div className="modal-body">
          <div className="text-input-wrap">
            <label htmlFor="global-search-input" className="field-label">
              Kata kunci bahasa atau topik
            </label>
            <input
              ref={inputRef}
              id="global-search-input"
              type="search"
              className="text-input"
              placeholder="Contoh: python, c++, go, grid, sql"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          {results.length === 0 ? (
            <div className="state-panel">
              <strong>Tidak ada misi yang cocok untuk "{query}"</strong>
              <p className="row-sub">
                Coba kata kunci lain seperti Python, JavaScript, C++, Go, Grid, atau SQL.
              </p>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setQuery('')}>
                Hapus pencarian
              </button>
            </div>
          ) : (
            results.map((ch) => {
              const track = TRACKS.find((t) => t.id === ch.trackId)
              const done = completedIds.includes(ch.id)
              return (
                <button
                  key={ch.id}
                  type="button"
                  className="search-result-btn"
                  onClick={() => {
                    onSelectChallenge(ch.trackId, ch.id)
                    onClose()
                  }}
                >
                  <div className="row-main">
                    <span className="row-title">
                      {track?.shortLabel} Misi {ch.order}: {ch.title}
                    </span>
                    <span className="row-sub">{ch.summary}</span>
                  </div>
                  <span className={`status-pill ${done ? 'status-pill-done' : 'status-pill-todo'}`}>
                    {done ? 'Selesai' : `+${ch.xp} XP`}
                  </span>
                </button>
              )
            })
          )}
        </div>
      </div>
    </div>
  )
}
