import { CHALLENGES, TRACKS, type TrackId } from '../data/curriculum'
import { DotLatticeCanvas } from '../components/DotLatticeCanvas'
import { CurriculumSection } from '../components/CurriculumSection'
import { RoadmapSection } from '../components/RoadmapSection'

interface HomePageProps {
  activeTrack: TrackId
  theme: 'light' | 'dark'
  completedIds: string[]
  totalXp: number
  maxXp: number
  onSelectTrack: (trackId: TrackId) => void
  onStartQuest: (trackId: TrackId, challengeId?: string) => void
  onOpenQuiz: () => void
  onResetProgress: () => void
}

export function HomePage({
  activeTrack,
  theme,
  completedIds,
  totalXp,
  maxXp,
  onSelectTrack,
  onStartQuest,
  onOpenQuiz,
  onResetProgress,
}: HomePageProps) {
  const activeTrackChallenges = CHALLENGES.filter((c) => c.trackId === activeTrack)
  const activeTrackObj = TRACKS.find((t) => t.id === activeTrack) ?? TRACKS[0]
  const firstMission = activeTrackChallenges[0]

  return (
    <>
      <section className="hero-section" aria-labelledby="hero-heading">
        <div className="container hero-grid">
          <div className="hero-copy">
            <h1 id="hero-heading" className="hero-title">
              Belajar 6 bahasa pemrograman lewat quest kode bertahap.
            </h1>
            <p className="hero-lead">
              Pilih jalur Python, JavaScript, HTML/CSS, SQL, C++, atau Go. Setiap misi dibuka pada
              halaman quest khusus berisi konsep singkat, editor langsung, dan pemeriksaan otomatis.
            </p>

            <div className="hero-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onStartQuest(activeTrack, firstMission.id)}
              >
                Mulai Misi 1 ({activeTrackObj.shortLabel})
              </button>
              <a href="#kurikulum" className="btn btn-secondary">
                Lihat 6 Jalur Bahasa
              </a>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => onOpenQuiz()}
              >
                Latihan Kuis (150 Soal)
              </button>
            </div>

            <div className="hero-session-bar" aria-label="Status latihan sesi lokal">
              <span className="session-metric">
                Misi selesai:
                <strong>
                  {completedIds.length}/{CHALLENGES.length}
                </strong>
              </span>
              <span className="session-metric">
                XP sesi:
                <strong>{totalXp} XP</strong>
              </span>
              <span className="session-metric">
                Jalur aktif:
                <strong>{activeTrackObj.shortLabel}</strong>
              </span>
            </div>
          </div>

          <DotLatticeCanvas
            activeTrack={activeTrack}
            onSelectTrack={onSelectTrack}
            theme={theme}
            completedCount={completedIds.length}
            totalChallenges={CHALLENGES.length}
          />
        </div>
      </section>

      <CurriculumSection
        activeTrack={activeTrack}
        completedIds={completedIds}
        onStartQuest={onStartQuest}
      />

      <section
        id="pratinjau-quest"
        className="section-quests-preview"
        aria-labelledby="quest-thumb-heading"
      >
        <div className="container">
          <div className="section-header-split">
            <div>
              <h2 id="quest-thumb-heading" className="section-title">
                Thumbnail Quest: {activeTrackObj.name}
              </h2>
              <p className="section-subtitle">
                Pilih bahasa untuk melihat pratinjau bab, lalu klik salah satu misi untuk masuk ke
                halaman quest interaktif.
              </p>
            </div>

            <div className="arena-track-tabs" role="tablist" aria-label="Pratinjau quest per bahasa">
              {TRACKS.map((track) => (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTrack === track.id}
                  className={`chip ${activeTrack === track.id ? 'is-active' : ''}`}
                  onClick={() => onSelectTrack(track.id)}
                >
                  {track.shortLabel}
                </button>
              ))}
            </div>
          </div>

          <div className="quest-thumb-grid">
            {activeTrackChallenges.map((quest) => {
              const done = completedIds.includes(quest.id)
              return (
                <article key={quest.id} className="quest-thumb-card">
                  <div className="quest-thumb-top">
                    <div className="track-meta-row">
                      <span className="quest-thumb-chapter">{quest.chapter}</span>
                      <span className={`status-pill ${done ? 'status-pill-done' : 'status-pill-todo'}`}>
                        {done ? 'Selesai' : `+${quest.xp} XP`}
                      </span>
                    </div>
                    <h3 className="quest-thumb-title">
                      Misi {quest.order}: {quest.title}
                    </h3>
                    <p className="track-desc">{quest.summary}</p>
                  </div>

                  <div className="quest-thumb-footer">
                    <span className="row-sub">{activeTrackObj.shortLabel}</span>
                    <button
                      type="button"
                      className={quest.order === 1 ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm'}
                      onClick={() => onStartQuest(activeTrack, quest.id)}
                    >
                      {done ? `Ulangi Misi ${quest.order}` : `Mulai Misi ${quest.order}`}
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <RoadmapSection
        completedIds={completedIds}
        totalXp={totalXp}
        maxXp={maxXp}
        onOpenTrack={(trackId) => onStartQuest(trackId)}
        onResetProgress={onResetProgress}
      />
    </>
  )
}
