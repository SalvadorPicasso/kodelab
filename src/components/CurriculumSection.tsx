import { useMemo, useState } from 'react'
import { CHALLENGES, TRACKS, type TrackCategory, type TrackId } from '../data/curriculum'
import { TrackThumbnail } from './TrackThumbnail'

interface CurriculumSectionProps {
  activeTrack: TrackId
  completedIds: string[]
  onStartQuest: (trackId: TrackId, challengeId?: string) => void
}

const CATEGORIES: Array<'Semua' | TrackCategory> = [
  'Semua',
  'Pemula',
  'Web',
  'Data',
  'Sistem',
  'Backend',
]

export function CurriculumSection({
  activeTrack,
  completedIds,
  onStartQuest,
}: CurriculumSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | TrackCategory>('Semua')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredTracks = useMemo(() => {
    const q = searchTerm.trim().toLowerCase()
    return TRACKS.filter((track) => {
      const catMatch = selectedCategory === 'Semua' || track.category === selectedCategory
      if (!catMatch) return false
      if (!q) return true
      const trackChallenges = CHALLENGES.filter((c) => c.trackId === track.id)
      return (
        track.name.toLowerCase().includes(q) ||
        track.description.toLowerCase().includes(q) ||
        track.category.toLowerCase().includes(q) ||
        trackChallenges.some((c) => c.title.toLowerCase().includes(q))
      )
    })
  }, [selectedCategory, searchTerm])

  const flagship = filteredTracks.find((t) => t.id === 'python')
  const secondaryTracks = filteredTracks.filter((t) => t.id !== 'python')

  const getTrackStats = (trackId: TrackId) => {
    const list = CHALLENGES.filter((c) => c.trackId === trackId)
    const done = list.filter((c) => completedIds.includes(c.id)).length
    return { list, done, total: list.length }
  }

  return (
    <section id="kurikulum" className="section-curriculum" aria-labelledby="curriculum-heading">
      <div className="container">
        <div className="section-header-split">
          <div>
            <h2 id="curriculum-heading" className="section-title">
              Enam jalur bahasa pemrograman
            </h2>
            <p className="section-subtitle">
              Setiap bahasa memiliki 5 misi bertahap dengan konsep singkat dan eksekusi kode nyata
              di halaman quest.
            </p>
          </div>

          <div className="filter-controls">
            <div className="filter-chips" role="group" aria-label="Saring kategori bahasa">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  className="chip"
                  aria-pressed={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="text-input-wrap">
              <label htmlFor="curriculum-search" className="field-label">
                Saring bahasa
              </label>
              <input
                id="curriculum-search"
                type="search"
                className="text-input"
                placeholder="Cari Python, C++, Go, SQL..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>

        {filteredTracks.length === 0 ? (
          <div className="state-panel" role="status">
            <strong>Tidak ada jalur yang cocok dengan filter saat ini</strong>
            <p className="row-sub">
              Filter kategori "{selectedCategory}" dan pencarian "{searchTerm}" tidak mengembalikan
              jalur belajar.
            </p>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setSelectedCategory('Semua')
                setSearchTerm('')
              }}
            >
              Reset filter
            </button>
          </div>
        ) : (
          <div className="curriculum-stack">
            {flagship &&
              (() => {
                const stats = getTrackStats(flagship.id)
                const pct = Math.round((stats.done / stats.total) * 100)
                return (
                  <article
                    className={`track-card track-flagship ${activeTrack === flagship.id ? 'is-selected' : ''}`}
                  >
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <TrackThumbnail
                        trackId={flagship.id}
                        completed={stats.done}
                        total={stats.total}
                      />
                      <div className="track-flagship-body">
                        <div className="track-meta-row">
                          <span className="tag-code">{flagship.category}</span>
                          <span className="row-sub">
                            {stats.total} misi, tingkat {flagship.level}
                          </span>
                        </div>
                        <h3 className="track-title" style={{ fontSize: '24px' }}>
                          {flagship.name}
                        </h3>
                        <p className="track-desc">{flagship.description}</p>

                        <div className="progress-row">
                          <div className="progress-label-row">
                            <span>Progres sesi</span>
                            <span>
                              {stats.done}/{stats.total} misi selesai
                            </span>
                          </div>
                          <div className="progress-track" aria-hidden="true">
                            <div className="progress-fill" style={{ width: `${pct}%` }} />
                          </div>
                        </div>

                        <div>
                          <button
                            type="button"
                            className="btn btn-primary"
                            onClick={() => onStartQuest(flagship.id, stats.list[0].id)}
                          >
                            Mulai Misi 1 Python
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="track-flagship-syllabus">
                      <span className="mission-goal-label">Daftar 5 misi di Python Dasar</span>
                      <ul className="syllabus-mini-list">
                        {stats.list.map((mission) => {
                          const done = completedIds.includes(mission.id)
                          return (
                            <li key={mission.id} className="syllabus-mini-item">
                              <span className="syllabus-mini-title">
                                {mission.order}. {mission.title}
                              </span>
                              <button
                                type="button"
                                className="btn btn-ghost btn-sm"
                                onClick={() => onStartQuest(flagship.id, mission.id)}
                              >
                                {done ? 'Ulangi' : `Mulai Misi ${mission.order}`}
                              </button>
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  </article>
                )
              })()}

            {secondaryTracks.length > 0 && (
              <div className="track-grid-secondary">
                {secondaryTracks.map((track) => {
                  const stats = getTrackStats(track.id)
                  const pct = Math.round((stats.done / stats.total) * 100)
                  return (
                    <article
                      key={track.id}
                      className={`track-card ${activeTrack === track.id ? 'is-selected' : ''}`}
                    >
                      <TrackThumbnail
                        trackId={track.id}
                        completed={stats.done}
                        total={stats.total}
                      />
                      <div className="track-card-inner" style={{ height: 'auto' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                          <div className="track-meta-row">
                            <span className="tag-code">{track.category}</span>
                            <span className="row-sub">
                              {stats.total} misi, {track.level}
                            </span>
                          </div>
                          <h3 className="track-title">{track.name}</h3>
                          <p className="track-desc">{track.description}</p>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                          <div className="progress-row">
                            <div className="progress-label-row">
                              <span>Progres sesi</span>
                              <span>
                                {stats.done}/{stats.total} selesai
                              </span>
                            </div>
                            <div className="progress-track" aria-hidden="true">
                              <div className="progress-fill" style={{ width: `${pct}%` }} />
                            </div>
                          </div>

                          <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() => onStartQuest(track.id, stats.list[0].id)}
                          >
                            Mulai Misi 1 {track.shortLabel}
                          </button>
                        </div>
                      </div>
                    </article>
                  )
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
