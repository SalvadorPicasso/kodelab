import { useEffect, useRef } from 'react'
import type { LocalUser } from '../pages/LoginPage'

interface NavbarProps {
  currentPath: string
  theme: 'light' | 'dark'
  user: LocalUser | null
  onToggleTheme: () => void
  onOpenSearch: () => void
  onNavigate: (path: string) => void
  mobileMenuOpen: boolean
  onSetMobileMenuOpen: (open: boolean) => void
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'U'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[1][0]).toUpperCase()
}

export function Navbar({
  currentPath,
  theme,
  user,
  onToggleTheme,
  onOpenSearch,
  onNavigate,
  mobileMenuOpen,
  onSetMobileMenuOpen,
}: NavbarProps) {
  const menuBtnRef = useRef<HTMLButtonElement | null>(null)
  const closeDrawerRef = useRef<HTMLButtonElement | null>(null)
  const wasOpenRef = useRef(false)

  useEffect(() => {
    if (mobileMenuOpen) {
      wasOpenRef.current = true
      closeDrawerRef.current?.focus()
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          onSetMobileMenuOpen(false)
        }
      }
      window.addEventListener('keydown', handleKeyDown)
      return () => window.removeEventListener('keydown', handleKeyDown)
    }
    if (wasOpenRef.current) {
      wasOpenRef.current = false
      menuBtnRef.current?.focus()
    }
  }, [mobileMenuOpen, onSetMobileMenuOpen])

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault()
    onSetMobileMenuOpen(false)
    onNavigate(target)
  }

  return (
    <>
      <header className="site-header">
        <div className="container nav-inner">
          <a
            href="/"
            className="brand-link"
            aria-label="Kodelab beranda"
            onClick={(e) => handleLink(e, '/')}
          >
            <span className="brand-mark" aria-hidden="true">
              {'/>'}
            </span>
            <span>Kodelab</span>
          </a>

          <nav className="nav-links" aria-label="Navigasi utama">
            <a
              href="/#kurikulum"
              className="nav-link"
              aria-current={currentPath === '/' ? 'page' : undefined}
              onClick={(e) => handleLink(e, '/#kurikulum')}
            >
              Kurikulum
            </a>
            <a
              href="/quest/python/py-1"
              className="nav-link"
              aria-current={currentPath.startsWith('/quest') ? 'page' : undefined}
              onClick={(e) => handleLink(e, '/quest/python/py-1')}
            >
              Halaman Quest
            </a>
            <a
              href="/quiz/python"
              className="nav-link"
              aria-current={currentPath.startsWith('/quiz') ? 'page' : undefined}
              onClick={(e) => handleLink(e, '/quiz/python')}
            >
              Kuis
            </a>
            <a
              href="/#peta"
              className="nav-link"
              onClick={(e) => handleLink(e, '/#peta')}
            >
              Peta Belajar
            </a>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="search-trigger"
              onClick={onOpenSearch}
              aria-label="Cari materi dan misi coding (Ctrl+K)"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <line x1="20" y1="20" x2="16.2" y2="16.2" />
              </svg>
              <span className="search-trigger-label">Cari misi</span>
              <kbd className="kbd-hint">Ctrl K</kbd>
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={onToggleTheme}
              aria-pressed={theme === 'dark'}
              aria-label={theme === 'dark' ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
            >
              <span>{theme === 'dark' ? 'Terang' : 'Gelap'}</span>
            </button>

            <button
              type="button"
              className="user-pill-btn"
              onClick={() => onNavigate('/login')}
              aria-label={user ? `Akun ${user.name}` : 'Masuk ke akun lokal'}
            >
              {user ? (
                <>
                  <span className="user-initials" aria-hidden="true">
                    {getInitials(user.name)}
                  </span>
                  <span className="search-trigger-label">{user.name}</span>
                </>
              ) : (
                <span>Masuk</span>
              )}
            </button>

            <button
              ref={menuBtnRef}
              type="button"
              className="icon-btn mobile-menu-btn"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => onSetMobileMenuOpen(true)}
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div
          className="mobile-drawer-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) onSetMobileMenuOpen(false)
          }}
        >
          <div
            id="mobile-nav-drawer"
            className="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu navigasi"
          >
            <div className="mobile-drawer-header">
              <strong>Navigasi</strong>
              <button
                ref={closeDrawerRef}
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => onSetMobileMenuOpen(false)}
              >
                Tutup
              </button>
            </div>
            <nav className="mobile-drawer-nav" aria-label="Tautan halaman">
              <a
                href="/"
                className="mobile-drawer-link"
                onClick={(e) => handleLink(e, '/')}
              >
                Beranda &amp; Kurikulum
              </a>
              <a
                href="/quest/python/py-1"
                className="mobile-drawer-link"
                onClick={(e) => handleLink(e, '/quest/python/py-1')}
              >
                Halaman Quest
              </a>
              <a
                href="/quiz/python"
                className="mobile-drawer-link"
                onClick={(e) => handleLink(e, '/quiz/python')}
              >
                Kuis (150 Soal)
              </a>
              <a
                href="/login"
                className="mobile-drawer-link"
                onClick={(e) => handleLink(e, '/login')}
              >
                {user ? `Akun (${user.name})` : 'Masuk / Buat Akun'}
              </a>
              <a
                href="/maintenance"
                className="mobile-drawer-link"
                onClick={(e) => handleLink(e, '/maintenance')}
              >
                Status Pemeliharaan
              </a>
              <a
                href="/error"
                className="mobile-drawer-link"
                onClick={(e) => handleLink(e, '/error')}
              >
                Halaman Error
              </a>
            </nav>
          </div>
        </div>
      )}
    </>
  )
}
