import { useEffect, useRef, useState } from 'react'
import { CHALLENGES, TRACKS, type TrackId } from '../data/curriculum'

interface RoadmapSectionProps {
  completedIds: string[]
  totalXp: number
  maxXp: number
  onOpenTrack: (trackId: TrackId) => void
  onResetProgress: () => void
}

export function RoadmapSection({
  completedIds,
  totalXp,
  maxXp,
  onOpenTrack,
  onResetProgress,
}: RoadmapSectionProps) {
  const [confirmOpen, setConfirmOpen] = useState(false)
  const cancelBtnRef = useRef<HTMLButtonElement | null>(null)
  const resetTriggerRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    if (!confirmOpen) return
    cancelBtnRef.current?.focus()
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setConfirmOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      resetTriggerRef.current?.focus()
    }
  }, [confirmOpen])

  return (
    <section id="peta" className="section-roadmap" aria-labelledby="roadmap-heading">
      <div className="container">
        <div className="section-header-split">
          <div>
            <h2 id="roadmap-heading" className="section-title">
              Peta Belajar Sesi Ini
            </h2>
            <p className="section-subtitle">
              Seluruh angka di bawah berasal langsung dari misi yang kamu selesaikan dan tersimpan di
              browser ini.
            </p>
          </div>
        </div>

        <div className="roadmap-layout">
          <div className="stacked-list" role="list" aria-label="Ringkasan progres per jalur bahasa">
            {TRACKS.map((track) => {
              const items = CHALLENGES.filter((c) => c.trackId === track.id)
              const doneItems = items.filter((c) => completedIds.includes(c.id))
              const trackXp = doneItems.reduce((sum, item) => sum + item.xp, 0)
              const allDone = doneItems.length === items.length

              return (
                <div key={track.id} className="stacked-list-row" role="listitem">
                  <div className="row-main">
                    <span className="row-title">{track.name}</span>
                    <span className="row-sub">
                      {doneItems.length} dari {items.length} misi selesai, {trackXp} XP terkumpul
                    </span>
                  </div>

                  <div className="row-actions">
                    <span
                      className={`status-pill ${allDone ? 'status-pill-done' : 'status-pill-todo'}`}
                    >
                      {allDone ? 'Tuntas' : 'Berjalan'}
                    </span>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => onOpenTrack(track.id)}
                    >
                      {doneItems.length === 0 ? 'Mulai' : 'Lanjutkan'}
                    </button>
                  </div>
                </div>
              )
            })}
          </div>

          <aside className="roadmap-summary-panel" aria-label="Ringkasan XP sesi">
            <h3 className="track-title">Ringkasan Progres</h3>
            <div className="progress-row">
              <div className="progress-label-row">
                <span>Total XP</span>
                <strong>
                  {totalXp} / {maxXp} XP
                </strong>
              </div>
              <div className="progress-track" aria-hidden="true">
                <div
                  className="progress-fill"
                  style={{ width: `${Math.round((totalXp / Math.max(maxXp, 1)) * 100)}%` }}
                />
              </div>
            </div>

            {completedIds.length === 0 ? (
              <p className="row-sub">
                Belum ada misi yang selesai. Selesaikan misi pertama di Arena Kode untuk mulai
                mengumpulkan XP.
              </p>
            ) : (
              <p className="row-sub">
                Kamu telah menuntaskan {completedIds.length} dari {CHALLENGES.length} misi yang
                tersedia di Kodelab.
              </p>
            )}

            <button
              ref={resetTriggerRef}
              type="button"
              className="btn btn-danger btn-sm"
              disabled={completedIds.length === 0}
              onClick={() => setConfirmOpen(true)}
            >
              Reset Progres Sesi
            </button>
          </aside>
        </div>
      </div>

      {confirmOpen && (
        <div
          className="modal-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setConfirmOpen(false)
          }}
        >
          <div
            className="modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="reset-dialog-title"
          >
            <div className="modal-header">
              <h3 id="reset-dialog-title" style={{ fontSize: '18px' }}>
                Hapus progres sesi ini?
              </h3>
            </div>
            <div className="modal-body">
              <p className="row-sub">
                Seluruh {completedIds.length} misi yang selesai dan {totalXp} XP yang tersimpan di
                browser ini akan dikembalikan ke nol.
              </p>
            </div>
            <div className="modal-footer">
              <button
                ref={cancelBtnRef}
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setConfirmOpen(false)}
              >
                Batal
              </button>
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={() => {
                  onResetProgress()
                  setConfirmOpen(false)
                }}
              >
                Ya, hapus progres
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
