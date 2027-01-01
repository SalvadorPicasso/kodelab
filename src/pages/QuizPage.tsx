import { type ReactNode, useEffect, useMemo, useState } from 'react'
import {
  QUIZ_BOSS_PROJECTS,
  QUIZ_QUESTIONS,
  QUIZ_TIERS,
  QUIZ_TRACKS,
  SQL_QUIZ_DATASET,
  type QuizQuestion,
  type QuizTier,
  type QuizTrackId,
} from '../data/quizzes'

interface QuizPageProps {
  trackId: QuizTrackId
  level?: number
  completedQuizIds: string[]
  quizXp: number
  onNavigate: (path: string) => void
  onMarkQuizCompleted: (quizId: string) => void
  onResetTrackQuizzes: (trackId: QuizTrackId) => void
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const

const TIER_LABELS: Record<QuizTier, string> = {
  pemula: 'Pemula',
  menengah: 'Menengah',
  mahir: 'Mahir',
}

function renderFormattedText(text: string): ReactNode[] {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g)
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      return (
        <code key={idx} className="quiz-inline-code">
          {part.slice(1, -1)}
        </code>
      )
    }
    if (part.startsWith('**') && part.endsWith('**') && part.length >= 4) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length >= 2) {
      return <em key={idx}>{part.slice(1, -1)}</em>
    }
    return part
  })
}

export function QuizPage({
  trackId,
  level,
  completedQuizIds,
  quizXp,
  onNavigate,
  onMarkQuizCompleted,
  onResetTrackQuizzes,
}: QuizPageProps) {
  const trackMeta = QUIZ_TRACKS.find((t) => t.id === trackId) ?? QUIZ_TRACKS[0]
  const trackQuestions = useMemo(
    () =>
      QUIZ_QUESTIONS.filter((q) => q.trackId === trackId).sort((a, b) => a.level - b.level),
    [trackId],
  )

  const initialLevel = useMemo(() => {
    if (level && level >= 1 && level <= trackQuestions.length) return level
    const firstUnsolved = trackQuestions.find((q) => !completedQuizIds.includes(q.id))
    return firstUnsolved ? firstUnsolved.level : 1
  }, [level, trackQuestions, completedQuizIds])

  const [activeLevel, setActiveLevel] = useState<number>(initialLevel)
  const [tierFilter, setTierFilter] = useState<'all' | QuizTier>('all')
  const [selectedByQuiz, setSelectedByQuiz] = useState<Record<string, number>>({})
  const [wrongQuizIds, setWrongQuizIds] = useState<string[]>([])
  const [showDataset, setShowDataset] = useState<boolean>(true)

  useEffect(() => {
    if (level && level >= 1 && level <= trackQuestions.length) {
      setActiveLevel(level)
    } else {
      const firstUnsolved = trackQuestions.find((q) => !completedQuizIds.includes(q.id))
      setActiveLevel(firstUnsolved ? firstUnsolved.level : 1)
    }
    setTierFilter('all')
    // Only reset when switching tracks or explicit level route param changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trackId, level])

  const currentQuestion: QuizQuestion =
    trackQuestions.find((q) => q.level === activeLevel) ?? trackQuestions[0]

  const selectedOption = selectedByQuiz[currentQuestion.id]
  const hasAnswered = selectedOption !== undefined
  const isCorrect = hasAnswered && selectedOption === currentQuestion.answerIndex
  const isSolved = completedQuizIds.includes(currentQuestion.id)

  const completedInTrack = trackQuestions.filter((q) => completedQuizIds.includes(q.id)).length
  const totalSolvedAll = QUIZ_QUESTIONS.filter((q) => completedQuizIds.includes(q.id)).length
  const maxTrackXp = trackQuestions.reduce((sum, q) => sum + q.xp, 0)
  const trackXp = trackQuestions
    .filter((q) => completedQuizIds.includes(q.id))
    .reduce((sum, q) => sum + q.xp, 0)

  const visibleLevels = useMemo(() => {
    if (tierFilter === 'all') return trackQuestions
    return trackQuestions.filter((q) => q.tier === tierFilter)
  }, [trackQuestions, tierFilter])

  const bossAfterCurrent = QUIZ_BOSS_PROJECTS.find(
    (b) => b.trackId === trackId && b.afterLevel === currentQuestion.level,
  )

  const handleSelectOption = (optionIdx: number) => {
    if (hasAnswered) return
    setSelectedByQuiz((prev) => ({ ...prev, [currentQuestion.id]: optionIdx }))
    if (optionIdx === currentQuestion.answerIndex) {
      onMarkQuizCompleted(currentQuestion.id)
      setWrongQuizIds((prev) => prev.filter((id) => id !== currentQuestion.id))
    } else {
      setWrongQuizIds((prev) =>
        prev.includes(currentQuestion.id) ? prev : [...prev, currentQuestion.id],
      )
    }
  }

  const handleRetryQuestion = () => {
    setSelectedByQuiz((prev) => {
      const next = { ...prev }
      delete next[currentQuestion.id]
      return next
    })
  }

  const goToLevel = (nextLevel: number) => {
    if (nextLevel < 1 || nextLevel > trackQuestions.length) return
    setActiveLevel(nextLevel)
    onNavigate(`/quiz/${trackId}/${nextLevel}`)
  }

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      ) {
        return
      }
      const key = e.key.toLowerCase()
      if (!hasAnswered) {
        const keyMap: Record<string, number> = {
          '1': 0,
          a: 0,
          '2': 1,
          b: 1,
          '3': 2,
          c: 2,
          '4': 3,
          d: 3,
        }
        if (key in keyMap) {
          e.preventDefault()
          handleSelectOption(keyMap[key])
        }
      } else if (e.key === 'Enter' && isCorrect && currentQuestion.level < trackQuestions.length) {
        e.preventDefault()
        goToLevel(currentQuestion.level + 1)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  const trackIdx = QUIZ_TRACKS.findIndex((t) => t.id === trackId)
  const nextTrack =
    trackIdx >= 0 && trackIdx < QUIZ_TRACKS.length - 1 ? QUIZ_TRACKS[trackIdx + 1] : undefined

  const progressPct = Math.round((completedInTrack / trackQuestions.length) * 100)

  return (
    <section className="quest-page-shell" aria-labelledby="quiz-page-heading">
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
              <span className="quest-thumb-chapter">
                Bank Kuis Interaktif · {QUIZ_QUESTIONS.length} Soal · 5 Bahasa
              </span>
              <h1 id="quiz-page-heading" style={{ fontSize: '24px' }}>
                {trackMeta.name} ({completedInTrack}/{trackQuestions.length})
              </h1>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px' }}>
            <span className="tag-code">
              XP {trackMeta.shortLabel}: {trackXp}/{maxTrackXp}
            </span>
            <span className="tag-code">
              Total Kuis: {totalSolvedAll}/{QUIZ_QUESTIONS.length} ({quizXp} XP)
            </span>
          </div>
        </div>

        <div
          className="arena-track-tabs"
          role="tablist"
          aria-label="Pilih bahasa kuis"
          style={{ marginBottom: '20px' }}
        >
          {QUIZ_TRACKS.map((track) => {
            const solvedCount = QUIZ_QUESTIONS.filter(
              (q) => q.trackId === track.id && completedQuizIds.includes(q.id),
            ).length
            return (
              <button
                key={track.id}
                type="button"
                role="tab"
                aria-selected={track.id === trackId}
                className={`chip ${track.id === trackId ? 'is-active' : ''}`}
                onClick={() => onNavigate(`/quiz/${track.id}`)}
              >
                {track.shortLabel} ({solvedCount}/30)
              </button>
            )
          })}
        </div>

        <div className="quiz-layout">
          <aside className="quiz-sidebar" aria-label="Daftar level kuis">
            <div className="quest-concept-card">
              <div className="track-meta-row">
                <strong>Progres {trackMeta.shortLabel}</strong>
                <span className="row-sub">{progressPct}%</span>
              </div>
              <div className="quiz-progress-bar" aria-hidden="true">
                <div className="quiz-progress-fill" style={{ width: `${progressPct}%` }} />
              </div>
              <p className="row-sub">{trackMeta.description}</p>
            </div>

            <div className="quest-concept-card">
              <div className="track-meta-row">
                <strong>Pilih Tingkat</strong>
              </div>
              <div className="filter-chips" role="tablist" aria-label="Filter tingkat kuis">
                <button
                  type="button"
                  role="tab"
                  aria-selected={tierFilter === 'all'}
                  className={`chip ${tierFilter === 'all' ? 'is-active' : ''}`}
                  onClick={() => setTierFilter('all')}
                >
                  Semua (30)
                </button>
                {QUIZ_TIERS.map((tier) => (
                  <button
                    key={tier.id}
                    type="button"
                    role="tab"
                    aria-selected={tierFilter === tier.id}
                    className={`chip ${tierFilter === tier.id ? 'is-active' : ''}`}
                    onClick={() => setTierFilter(tier.id)}
                  >
                    {tier.label}
                  </button>
                ))}
              </div>

              <div className="quiz-level-grid" role="list" aria-label="Nomor level">
                {visibleLevels.map((q) => {
                  const done = completedQuizIds.includes(q.id)
                  const wrong = !done && wrongQuizIds.includes(q.id)
                  const isCurrent = q.level === currentQuestion.level
                  return (
                    <button
                      key={q.id}
                      type="button"
                      role="listitem"
                      aria-current={isCurrent ? 'step' : undefined}
                      aria-label={`Level ${q.level}: ${q.topic}${done ? ' (selesai)' : ''}`}
                      title={`Level ${q.level} · ${q.topic} (${q.type})`}
                      className={`quiz-level-btn${isCurrent ? ' is-current' : ''}${done ? ' is-done' : ''}${wrong ? ' is-wrong' : ''}`}
                      onClick={() => goToLevel(q.level)}
                    >
                      {q.level}
                    </button>
                  )
                })}
              </div>

              {completedInTrack > 0 && (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  style={{ marginTop: '8px' }}
                  onClick={() => {
                    onResetTrackQuizzes(trackId)
                    setSelectedByQuiz((prev) => {
                      const next = { ...prev }
                      for (const q of trackQuestions) delete next[q.id]
                      return next
                    })
                    setWrongQuizIds((prev) =>
                      prev.filter((id) => !trackQuestions.some((q) => q.id === id)),
                    )
                  }}
                >
                  Reset Progres {trackMeta.shortLabel}
                </button>
              )}
            </div>

            <div className="quest-concept-card">
              <strong>Peta Boss Project</strong>
              <div className="quiz-boss-list">
                {QUIZ_BOSS_PROJECTS.filter((b) => b.trackId === trackId).map((boss) => (
                  <div key={boss.afterLevel} className="quiz-boss-mini">
                    <span className="tag-code">Setelah Lv {boss.afterLevel}</span>
                    <div className="row-title">{boss.title}</div>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          <div className="quiz-main">
            {trackId === 'sql' && (
              <div className="quest-concept-card" style={{ marginBottom: '20px' }}>
                <div className="track-meta-row">
                  <strong>Dataset Contoh SQL (dipakai di semua soal)</strong>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setShowDataset((prev) => !prev)}
                  >
                    {showDataset ? 'Sembunyikan' : 'Tampilkan'}
                  </button>
                </div>

                {showDataset && (
                  <div className="quiz-dataset-grid">
                    <div>
                      <div className="quiz-dataset-label">Tabel <code>siswa</code></div>
                      <div className="quiz-table-wrap">
                        <table className="quiz-table">
                          <thead>
                            <tr>
                              <th>id</th>
                              <th>nama</th>
                              <th>umur</th>
                              <th>kota</th>
                              <th>nilai</th>
                            </tr>
                          </thead>
                          <tbody>
                            {SQL_QUIZ_DATASET.siswa.map((row) => (
                              <tr key={row.id}>
                                <td>{row.id}</td>
                                <td>{row.nama}</td>
                                <td>{row.umur}</td>
                                <td>{row.kota}</td>
                                <td>{row.nilai === null ? 'NULL' : row.nilai}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <div className="quiz-dataset-side">
                      <div>
                        <div className="quiz-dataset-label">Tabel <code>kursus</code></div>
                        <div className="quiz-table-wrap">
                          <table className="quiz-table">
                            <thead>
                              <tr>
                                <th>id</th>
                                <th>nama</th>
                              </tr>
                            </thead>
                            <tbody>
                              {SQL_QUIZ_DATASET.kursus.map((row) => (
                                <tr key={row.id}>
                                  <td>{row.id}</td>
                                  <td>{row.nama}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      <div>
                        <div className="quiz-dataset-label">Tabel <code>pendaftaran</code></div>
                        <div className="quiz-table-wrap">
                          <table className="quiz-table">
                            <thead>
                              <tr>
                                <th>siswa_id</th>
                                <th>kursus_id</th>
                              </tr>
                            </thead>
                            <tbody>
                              {SQL_QUIZ_DATASET.pendaftaran.map((row, idx) => (
                                <tr key={idx}>
                                  <td>{row.siswa_id}</td>
                                  <td>{row.kursus_id}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            <article className="quiz-card" aria-live="polite">
              <div className="quiz-card-meta">
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
                  <span className="tag-code">Level {currentQuestion.level}/30</span>
                  <span className="tag-code">{TIER_LABELS[currentQuestion.tier]}</span>
                  <span className="tag-code">{currentQuestion.type}</span>
                </div>
                <span className={`status-pill ${isSolved ? 'status-pill-done' : 'status-pill-todo'}`}>
                  {isSolved ? 'Selesai' : `+${currentQuestion.xp} XP`}
                </span>
              </div>

              <h2 className="quiz-topic-title">{currentQuestion.topic}</h2>
              <p className="quiz-prompt">{renderFormattedText(currentQuestion.prompt)}</p>

              {currentQuestion.code && (
                <pre className="quiz-code-block" aria-label={`Contoh kode ${trackMeta.shortLabel}`}>
                  <code>{currentQuestion.code}</code>
                </pre>
              )}

              <div className="quiz-options" role="group" aria-label="Pilihan jawaban">
                {currentQuestion.options.map((opt, idx) => {
                  const isSelected = selectedOption === idx
                  const isAnswer = idx === currentQuestion.answerIndex
                  let stateClass = ''
                  if (hasAnswered) {
                    if (isAnswer) stateClass = ' is-correct'
                    else if (isSelected) stateClass = ' is-incorrect'
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      className={`quiz-option-btn${stateClass}`}
                      disabled={hasAnswered}
                      onClick={() => handleSelectOption(idx)}
                    >
                      <span className="quiz-option-letter" aria-hidden="true">
                        {OPTION_LETTERS[idx]}
                      </span>
                      <span className="quiz-option-text">{renderFormattedText(opt)}</span>
                    </button>
                  )
                })}
              </div>

              <p className="quiz-shortcut-hint">
                Pintasan keyboard: tekan <code>A</code>–<code>D</code> atau <code>1</code>–<code>4</code>{' '}
                untuk memilih jawaban, <code>Enter</code> untuk lanjut saat benar.
              </p>

              {hasAnswered && (
                <div
                  className={`quiz-feedback ${isCorrect ? 'quiz-feedback-ok' : 'quiz-feedback-err'}`}
                  role="status"
                >
                  <strong>
                    {isCorrect
                      ? `Benar! Jawaban: ${OPTION_LETTERS[currentQuestion.answerIndex]}`
                      : `Belum tepat. Kunci jawaban: ${OPTION_LETTERS[currentQuestion.answerIndex]}`}
                  </strong>
                  <p>{renderFormattedText(currentQuestion.explanation)}</p>
                  {!isCorrect && (
                    <div>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={handleRetryQuestion}
                      >
                        Coba Lagi Level Ini
                      </button>
                    </div>
                  )}
                </div>
              )}

              <div className="quest-nav-footer">
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  disabled={currentQuestion.level <= 1}
                  onClick={() => goToLevel(currentQuestion.level - 1)}
                >
                  Level Sebelumnya
                </button>

                {currentQuestion.level < trackQuestions.length ? (
                  <button
                    type="button"
                    className={isCorrect ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm'}
                    onClick={() => goToLevel(currentQuestion.level + 1)}
                  >
                    Lanjut ke Level {currentQuestion.level + 1}
                  </button>
                ) : nextTrack ? (
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => onNavigate(`/quiz/${nextTrack.id}`)}
                  >
                    Lanjut ke {nextTrack.name}
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => onNavigate('/')}
                  >
                    Selesai &amp; Kembali
                  </button>
                )}
              </div>
            </article>

            {bossAfterCurrent && (
              <div className="quest-concept-card quiz-boss-card" style={{ marginTop: '20px' }}>
                <div className="track-meta-row">
                  <span className="tag-code">Boss Project · Tingkat {TIER_LABELS[bossAfterCurrent.tier]}</span>
                  <span className="row-sub">Setelah Level {bossAfterCurrent.afterLevel}</span>
                </div>
                <h3 style={{ fontSize: '20px' }}>{bossAfterCurrent.title}</h3>
                <p className="track-desc">{renderFormattedText(bossAfterCurrent.description)}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
