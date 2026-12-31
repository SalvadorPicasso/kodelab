import { useEffect, useState } from 'react'
import {
  CHALLENGES,
  SQL_TABLE_ROWS,
  TRACKS,
  type Challenge,
  type TrackId,
} from '../data/curriculum'
import { runChallengeCode, type RunResult } from '../lib/codeRunner'
import { DotLatticeCanvas } from '../components/DotLatticeCanvas'

interface QuestPageProps {
  trackId: TrackId
  challengeId: string
  theme: 'light' | 'dark'
  completedIds: string[]
  totalXp: number
  onNavigate: (path: string) => void
  onMarkCompleted: (challengeId: string) => void
}

export function QuestPage({
  trackId,
  challengeId,
  theme,
  completedIds,
  totalXp,
  onNavigate,
  onMarkCompleted,
}: QuestPageProps) {
  const trackChallenges = CHALLENGES.filter((c) => c.trackId === trackId)
  const challenge: Challenge =
    trackChallenges.find((c) => c.id === challengeId) ?? trackChallenges[0]
  const trackMeta = TRACKS.find((t) => t.id === trackId) ?? TRACKS[0]

  const [codeByChallenge, setCodeByChallenge] = useState<Record<string, string>>({})
  const [result, setResult] = useState<RunResult | null>(null)
  const [isRunning, setIsRunning] = useState(false)

  const currentCode = codeByChallenge[challenge.id] ?? challenge.starterCode

  useEffect(() => {
    setResult(null)
  }, [challenge.id])

  const handleRun = () => {
    setIsRunning(true)
    window.setTimeout(() => {
      const outcome = runChallengeCode(challenge.trackId, challenge.id, currentCode)
      setResult(outcome)
      setIsRunning(false)
      if (outcome.passed) {
        onMarkCompleted(challenge.id)
      }
    }, 100)
  }

  const handleReset = () => {
    setCodeByChallenge((prev) => ({ ...prev, [challenge.id]: challenge.starterCode }))
    setResult(null)
  }

  const handleFillSolution = () => {
    setCodeByChallenge((prev) => ({ ...prev, [challenge.id]: challenge.solutionCode }))
    setResult(null)
  }

  const handleInsertIndent = () => {
    setCodeByChallenge((prev) => ({ ...prev, [challenge.id]: `${currentCode}  ` }))
  }

  const currentIdx = trackChallenges.findIndex((c) => c.id === challenge.id)
  const prevChallenge = currentIdx > 0 ? trackChallenges[currentIdx - 1] : undefined
  const nextChallenge =
    currentIdx >= 0 && currentIdx < trackChallenges.length - 1
      ? trackChallenges[currentIdx + 1]
      : undefined
  const trackIdx = TRACKS.findIndex((t) => t.id === trackId)
  const nextTrack = trackIdx >= 0 && trackIdx < TRACKS.length - 1 ? TRACKS[trackIdx + 1] : undefined

  const completedInTrack = trackChallenges.filter((c) => completedIds.includes(c.id)).length
  const isCompleted = completedIds.includes(challenge.id)

  return (
    <section className="quest-page-shell" aria-labelledby="quest-page-heading">
      <div className="container">
        <div className="quest-topbar">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px' }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onNavigate('/')}
            >
              Kembali ke Beranda
            </button>
            <div>
              <span className="quest-thumb-chapter">{challenge.chapter}</span>
              <h1 id="quest-page-heading" style={{ fontSize: '24px' }}>
                {trackMeta.name}: Misi {challenge.order}
              </h1>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px' }}>
            <span className="tag-code">
              Progres {trackMeta.shortLabel}: {completedInTrack}/{trackChallenges.length}
            </span>
            <span className="tag-code">Total: {totalXp} XP</span>
          </div>
        </div>

        <div
          className="arena-track-tabs"
          role="tablist"
          aria-label="Ganti bahasa pemrograman"
          style={{ marginBottom: '20px' }}
        >
          {TRACKS.map((track) => {
            const firstOfTrack = CHALLENGES.find((c) => c.trackId === track.id)
            return (
              <button
                key={track.id}
                type="button"
                role="tab"
                aria-selected={track.id === trackId}
                className={`chip ${track.id === trackId ? 'is-active' : ''}`}
                onClick={() => {
                  if (firstOfTrack) onNavigate(`/quest/${track.id}/${firstOfTrack.id}`)
                }}
              >
                {track.shortLabel}
              </button>
            )
          })}
        </div>

        <div className="arena-workspace">
          <div className="arena-brief-panel">
            <div className="mission-list" role="tablist" aria-label={`Daftar misi ${trackMeta.name}`}>
              {trackChallenges.map((item) => {
                const done = completedIds.includes(item.id)
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={item.id === challenge.id}
                    className="mission-tab"
                    onClick={() => onNavigate(`/quest/${trackId}/${item.id}`)}
                  >
                    <span>Misi {item.order}</span>
                    <span className={`status-pill ${done ? 'status-pill-done' : 'status-pill-todo'}`}>
                      {done ? 'Selesai' : `${item.xp} XP`}
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="track-meta-row">
              <span className="tag-code">{challenge.chapter}</span>
              <span className={`status-pill ${isCompleted ? 'status-pill-done' : 'status-pill-todo'}`}>
                {isCompleted ? 'Misi selesai' : `Hadiah +${challenge.xp} XP`}
              </span>
            </div>

            <h2 className="mission-brief-title">{challenge.title}</h2>

            <div className="quest-concept-card">
              <span className="mission-goal-label">Konsep singkat: {challenge.conceptTitle}</span>
              <p className="track-desc" style={{ color: 'var(--text-primary)' }}>
                {challenge.conceptBody}
              </p>
              <pre className="console-pre">{challenge.conceptSnippet}</pre>
            </div>

            <div className="mission-goal-box">
              <span className="mission-goal-label">Instruksi misi</span>
              <p style={{ fontSize: '15px' }}>{challenge.instructions}</p>
              <span className="mission-goal-label" style={{ marginTop: '8px' }}>
                Kriteria lulus
              </span>
              <p className="row-sub" style={{ color: 'var(--text-primary)' }}>
                {challenge.goalText}
              </p>
            </div>

            {trackId === 'sql' && (
              <div className="mission-goal-box">
                <span className="mission-goal-label">Tabel referensi: kursus</span>
                <div className="sql-table-wrap">
                  <table className="sql-table">
                    <thead>
                      <tr>
                        <th>id</th>
                        <th>nama</th>
                        <th>kategori</th>
                        <th>xp</th>
                      </tr>
                    </thead>
                    <tbody>
                      {SQL_TABLE_ROWS.map((row) => (
                        <tr key={String(row.id)}>
                          <td>{row.id}</td>
                          <td>{row.nama}</td>
                          <td>{row.kategori}</td>
                          <td>{row.xp}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            <details className="hint-details">
              <summary>Lihat petunjuk pengerjaan</summary>
              <p className="hint-body">{challenge.hint}</p>
            </details>

            <DotLatticeCanvas
              activeTrack={trackId}
              theme={theme}
              completedCount={completedInTrack}
              totalChallenges={trackChallenges.length}
              compact
            />
          </div>

          <div className="arena-editor-panel">
            <div className="editor-header-bar">
              <label htmlFor="quest-code-editor" className="field-label">
                Editor kode ({trackMeta.shortLabel})
              </label>
              <button type="button" className="btn btn-ghost btn-sm" onClick={handleInsertIndent}>
                Sisipkan 2 spasi
              </button>
            </div>

            <textarea
              id="quest-code-editor"
              className="code-input"
              spellCheck={false}
              autoCapitalize="off"
              autoCorrect="off"
              value={currentCode}
              onChange={(e) =>
                setCodeByChallenge((prev) => ({ ...prev, [challenge.id]: e.target.value }))
              }
            />

            <div className="editor-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleRun}
                disabled={isRunning}
              >
                {isRunning ? 'Memeriksa kode...' : 'Jalankan & Periksa'}
              </button>
              <button type="button" className="btn btn-secondary" onClick={handleReset}>
                Reset kode
              </button>
              <button type="button" className="btn btn-ghost" onClick={handleFillSolution}>
                Isi contoh solusi
              </button>
            </div>

            <div className="output-panel" aria-live="polite">
              <div className="output-header">
                <span>Hasil eksekusi</span>
                {result && (
                  <span
                    className={`status-pill ${
                      result.passed ? 'status-pill-done' : 'status-pill-error'
                    }`}
                  >
                    {result.passed ? 'Lulus' : 'Perlu perbaikan'}
                  </span>
                )}
              </div>

              <div className="output-body">
                {isRunning ? (
                  <div className="feedback-banner feedback-idle">
                    <strong>Menjalankan pengujian untuk {challenge.title}...</strong>
                    <div className="skeleton-bar" aria-hidden="true" />
                  </div>
                ) : !result ? (
                  <div className="feedback-banner feedback-idle">
                    <strong>Belum dijalankan</strong>
                    <span>
                      Tekan Jalankan &amp; Periksa untuk melihat hasil output dan validasi misi ini.
                    </span>
                  </div>
                ) : (
                  <>
                    <div
                      className={`feedback-banner ${
                        result.passed ? 'feedback-pass' : 'feedback-fail'
                      }`}
                    >
                      <strong>{result.summary}</strong>
                      <span>{result.detail}</span>
                    </div>

                    {result.stdout.length > 0 && (
                      <div>
                        <span className="mission-goal-label">Output konsol</span>
                        <pre className="console-pre">{result.stdout.join('\n')}</pre>
                      </div>
                    )}

                    {result.htmlPreview && (
                      <div>
                        <span className="mission-goal-label">Pratinjau langsung HTML &amp; CSS</span>
                        <iframe
                          title={`Pratinjau HTML untuk ${challenge.title}`}
                          className="html-preview-frame"
                          sandbox=""
                          srcDoc={result.htmlPreview}
                          width={600}
                          height={180}
                        />
                      </div>
                    )}

                    {result.sqlTable && (
                      <div>
                        <span className="mission-goal-label">Hasil tabel SQL</span>
                        {result.sqlTable.rows.length === 0 ? (
                          <p className="row-sub">Query valid, tetapi mengembalikan 0 baris.</p>
                        ) : (
                          <div className="sql-table-wrap">
                            <table className="sql-table">
                              <thead>
                                <tr>
                                  {result.sqlTable.columns.map((col) => (
                                    <th key={col}>{col}</th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody>
                                {result.sqlTable.rows.map((row, rIdx) => (
                                  <tr key={rIdx}>
                                    {result.sqlTable!.columns.map((col) => (
                                      <td key={col}>{row[col]}</td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>

            <div className="quest-nav-footer">
              {prevChallenge ? (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => onNavigate(`/quest/${trackId}/${prevChallenge.id}`)}
                >
                  Misi {prevChallenge.order}: {prevChallenge.title}
                </button>
              ) : (
                <span className="row-sub">Awal jalur {trackMeta.shortLabel}</span>
              )}

              {nextChallenge ? (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => onNavigate(`/quest/${trackId}/${nextChallenge.id}`)}
                >
                  Lanjut Misi {nextChallenge.order}: {nextChallenge.title}
                </button>
              ) : nextTrack ? (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    const first = CHALLENGES.find((c) => c.trackId === nextTrack.id)
                    if (first) onNavigate(`/quest/${nextTrack.id}/${first.id}`)
                  }}
                >
                  Pindah ke Jalur {nextTrack.shortLabel}
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => onNavigate('/')}
                >
                  Selesai, kembali ke Beranda
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
