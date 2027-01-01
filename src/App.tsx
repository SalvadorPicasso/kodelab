import { useCallback, useEffect, useMemo, useState } from 'react'
import { CHALLENGES, TRACKS, type TrackId } from './data/curriculum'
import { QUIZ_QUESTIONS, QUIZ_TRACKS, type QuizTrackId } from './data/quizzes'
import { Navbar } from './components/Navbar'
import { SearchModal } from './components/SearchModal'
import { ErrorBoundary } from './components/ErrorBoundary'
import { HomePage } from './pages/HomePage'
import { QuestPage } from './pages/QuestPage'
import { QuizPage } from './pages/QuizPage'
import { LoginPage, type LocalUser } from './pages/LoginPage'
import { ErrorPage } from './pages/ErrorPage'
import { MaintenancePage } from './pages/MaintenancePage'

const STORAGE_PROGRESS_KEY = 'kodelab_completed_v1'
const STORAGE_QUIZ_PROGRESS_KEY = 'kodelab_quiz_completed_v1'
const STORAGE_THEME_KEY = 'kodelab_theme_v1'
const STORAGE_USER_KEY = 'kodelab_user_v1'
const BASE_PREFIX = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '')

function stripBase(pathname: string): string {
  if (BASE_PREFIX && pathname.startsWith(BASE_PREFIX)) {
    const rest = pathname.slice(BASE_PREFIX.length)
    return rest || '/'
  }
  return pathname || '/'
}

function withBase(target: string): string {
  if (!BASE_PREFIX) return target
  if (target === '/') return `${BASE_PREFIX}/`
  return `${BASE_PREFIX}${target.startsWith('/') ? target : `/${target}`}`
}

type RouteState =
  | { kind: 'home' }
  | { kind: 'quest'; trackId: TrackId; challengeId: string }
  | { kind: 'quiz'; trackId: QuizTrackId; level?: number }
  | { kind: 'login' }
  | { kind: 'maintenance' }
  | { kind: 'error'; code: '404' | '500'; path: string }

function parseRoute(pathname: string): RouteState {
  const clean = pathname.replace(/\/+$/, '') || '/'
  if (clean === '/') return { kind: 'home' }
  if (clean === '/login') return { kind: 'login' }
  if (clean === '/maintenance') return { kind: 'maintenance' }
  if (clean === '/error') return { kind: 'error', code: '500', path: clean }

  const quizMatch = /^\/quiz(?:\/([^/]+))?(?:\/(\d+))?$/.exec(clean)
  if (quizMatch) {
    const rawTrack = (quizMatch[1] || 'python') as QuizTrackId
    const trackExists = QUIZ_TRACKS.some((t) => t.id === rawTrack)
    if (trackExists) {
      const parsedLevel = quizMatch[2] ? Number.parseInt(quizMatch[2], 10) : undefined
      if (parsedLevel === undefined || (parsedLevel >= 1 && parsedLevel <= 30)) {
        return { kind: 'quiz', trackId: rawTrack, level: parsedLevel }
      }
    }
    return { kind: 'error', code: '404', path: clean }
  }

  const questMatch = /^\/quest\/([^/]+)(?:\/([^/]+))?$/.exec(clean)
  if (questMatch) {
    const rawTrack = questMatch[1] as TrackId
    const trackExists = TRACKS.some((t) => t.id === rawTrack)
    if (trackExists) {
      const list = CHALLENGES.filter((c) => c.trackId === rawTrack)
      const requestedId = questMatch[2]
      if (!requestedId) {
        return { kind: 'quest', trackId: rawTrack, challengeId: list[0].id }
      }
      if (list.some((c) => c.id === requestedId)) {
        return { kind: 'quest', trackId: rawTrack, challengeId: requestedId }
      }
    }
    return { kind: 'error', code: '404', path: clean }
  }

  return { kind: 'error', code: '404', path: clean }
}

export function App() {
  const [pathname, setPathname] = useState<string>(() => stripBase(window.location.pathname || '/'))
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_THEME_KEY)
      if (saved === 'dark' || saved === 'light') return saved
    } catch {
      // Ignore storage access errors.
    }
    return 'light'
  })

  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_PROGRESS_KEY)
      if (!raw) return []
      const parsed = JSON.parse(raw)
      return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : []
    } catch {
      return []
    }
  })

  const [completedQuizIds, setCompletedQuizIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_QUIZ_PROGRESS_KEY)
      if (!raw) return []
      const parsed = JSON.parse(raw)
      return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : []
    } catch {
      return []
    }
  })

  const [user, setUser] = useState<LocalUser | null>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_USER_KEY)
      if (!raw) return null
      const parsed = JSON.parse(raw) as Partial<LocalUser>
      if (typeof parsed.name === 'string' && typeof parsed.email === 'string') {
        return { name: parsed.name, email: parsed.email }
      }
    } catch {
      // Ignore invalid saved user JSON.
    }
    return null
  })

  const [activeTrack, setActiveTrack] = useState<TrackId>('python')
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const onPopState = () => {
      setPathname(stripBase(window.location.pathname || '/'))
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      window.localStorage.setItem(STORAGE_THEME_KEY, theme)
    } catch {
      // Ignore storage errors.
    }
  }, [theme])

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(completedIds))
    } catch {
      // Ignore storage errors.
    }
  }, [completedIds])

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_QUIZ_PROGRESS_KEY, JSON.stringify(completedQuizIds))
    } catch {
      // Ignore storage errors.
    }
  }, [completedQuizIds])

  useEffect(() => {
    try {
      if (user) {
        window.localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(user))
      } else {
        window.localStorage.removeItem(STORAGE_USER_KEY)
      }
    } catch {
      // Ignore storage errors.
    }
  }, [user])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const navigate = useCallback((target: string) => {
    const [rawPath, hash] = target.split('#')
    const nextPath = rawPath || '/'
    window.history.pushState({}, '', withBase(target))
    setPathname(nextPath)

    if (hash) {
      window.setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' })
      }, 40)
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [])

  const route = useMemo(() => parseRoute(pathname), [pathname])

  useEffect(() => {
    if (route.kind === 'quest') {
      setActiveTrack(route.trackId)
      const ch = CHALLENGES.find((c) => c.id === route.challengeId)
      document.title = ch
        ? `${ch.title} | Quest Kodelab`
        : 'Halaman Quest | Kodelab'
    } else if (route.kind === 'quiz') {
      const qt = QUIZ_TRACKS.find((t) => t.id === route.trackId)
      document.title = qt ? `${qt.name} | Kodelab` : 'Kuis Interaktif | Kodelab'
    } else if (route.kind === 'login') {
      document.title = 'Masuk | Kodelab'
    } else if (route.kind === 'maintenance') {
      document.title = 'Pemeliharaan Sistem | Kodelab'
    } else if (route.kind === 'error') {
      document.title = `Error ${route.code} | Kodelab`
    } else {
      document.title = 'Kodelab | Belajar Coding Interaktif di Browser'
    }
  }, [route])

  const totalXp = useMemo(
    () =>
      CHALLENGES.filter((c) => completedIds.includes(c.id)).reduce((sum, item) => sum + item.xp, 0),
    [completedIds],
  )
  const maxXp = useMemo(() => CHALLENGES.reduce((sum, item) => sum + item.xp, 0), [])
  const quizXp = useMemo(
    () =>
      QUIZ_QUESTIONS.filter((q) => completedQuizIds.includes(q.id)).reduce(
        (sum, item) => sum + item.xp,
        0,
      ),
    [completedQuizIds],
  )

  const handleStartQuest = useCallback(
    (trackId: TrackId, challengeId?: string) => {
      setActiveTrack(trackId)
      const list = CHALLENGES.filter((c) => c.trackId === trackId)
      const targetId =
        challengeId && list.some((c) => c.id === challengeId)
          ? challengeId
          : (list.find((c) => !completedIds.includes(c.id)) ?? list[0]).id
      navigate(`/quest/${trackId}/${targetId}`)
    },
    [completedIds, navigate],
  )

  const handleMarkCompleted = useCallback((challengeId: string) => {
    setCompletedIds((prev) => (prev.includes(challengeId) ? prev : [...prev, challengeId]))
  }, [])

  const handleMarkQuizCompleted = useCallback((quizId: string) => {
    setCompletedQuizIds((prev) => (prev.includes(quizId) ? prev : [...prev, quizId]))
  }, [])

  const handleResetTrackQuizzes = useCallback((targetTrackId: QuizTrackId) => {
    const trackQuizIds = new Set(
      QUIZ_QUESTIONS.filter((q) => q.trackId === targetTrackId).map((q) => q.id),
    )
    setCompletedQuizIds((prev) => prev.filter((id) => !trackQuizIds.has(id)))
  }, [])

  const handleFooterLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault()
    navigate(path)
  }

  return (
    <>
      <a href="#utama" className="skip-link">
        Langsung ke konten utama
      </a>

      <Navbar
        currentPath={pathname}
        theme={theme}
        user={user}
        onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
        onOpenSearch={() => setSearchOpen(true)}
        onNavigate={navigate}
        mobileMenuOpen={mobileMenuOpen}
        onSetMobileMenuOpen={setMobileMenuOpen}
      />

      <main id="utama">
        <ErrorBoundary onNavigateHome={() => navigate('/')}>
          {route.kind === 'home' && (
            <HomePage
              activeTrack={activeTrack}
              theme={theme}
              completedIds={completedIds}
              totalXp={totalXp}
              maxXp={maxXp}
              onSelectTrack={setActiveTrack}
              onStartQuest={handleStartQuest}
              onOpenQuiz={() => navigate('/quiz/python')}
              onResetProgress={() => setCompletedIds([])}
            />
          )}

          {route.kind === 'quest' && (
            <QuestPage
              trackId={route.trackId}
              challengeId={route.challengeId}
              theme={theme}
              completedIds={completedIds}
              totalXp={totalXp}
              onNavigate={navigate}
              onMarkCompleted={handleMarkCompleted}
            />
          )}

          {route.kind === 'quiz' && (
            <QuizPage
              trackId={route.trackId}
              level={route.level}
              completedQuizIds={completedQuizIds}
              quizXp={quizXp}
              onNavigate={navigate}
              onMarkQuizCompleted={handleMarkQuizCompleted}
              onResetTrackQuizzes={handleResetTrackQuizzes}
            />
          )}

          {route.kind === 'login' && (
            <LoginPage
              user={user}
              completedCount={completedIds.length}
              totalChallenges={CHALLENGES.length}
              totalXp={totalXp}
              onLogin={setUser}
              onLogout={() => setUser(null)}
              onNavigate={navigate}
            />
          )}

          {route.kind === 'maintenance' && <MaintenancePage onNavigate={navigate} />}

          {route.kind === 'error' && (
            <ErrorPage
              code={route.code}
              attemptedPath={route.path}
              onNavigate={navigate}
            />
          )}
        </ErrorBoundary>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px' }}>
            <span className="brand-mark" aria-hidden="true">
              {'/>'}
            </span>
            <strong>Kodelab</strong>
            <span className="footer-note">6 bahasa, 30 misi, 150 soal kuis, progres tersimpan lokal.</span>
          </div>

          <nav className="footer-links" aria-label="Tautan halaman">
            <a href="/#kurikulum" className="footer-link" onClick={(e) => handleFooterLink(e, '/#kurikulum')}>
              Kurikulum
            </a>
            <a href="/quest/python/py-1" className="footer-link" onClick={(e) => handleFooterLink(e, '/quest/python/py-1')}>
              Halaman Quest
            </a>
            <a href="/quiz/python" className="footer-link" onClick={(e) => handleFooterLink(e, '/quiz/python')}>
              Kuis
            </a>
            <a href="/login" className="footer-link" onClick={(e) => handleFooterLink(e, '/login')}>
              Masuk
            </a>
            <a href="/maintenance" className="footer-link" onClick={(e) => handleFooterLink(e, '/maintenance')}>
              Maintenance
            </a>
            <a href="/error" className="footer-link" onClick={(e) => handleFooterLink(e, '/error')}>
              Error Page
            </a>
          </nav>
        </div>
      </footer>

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectChallenge={handleStartQuest}
        completedIds={completedIds}
      />
    </>
  )
}

export default App
