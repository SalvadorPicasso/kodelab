import { useState, type FormEvent } from 'react'

export interface LocalUser {
  name: string
  email: string
}

interface LoginPageProps {
  user: LocalUser | null
  completedCount: number
  totalChallenges: number
  totalXp: number
  onLogin: (user: LocalUser) => void
  onLogout: () => void
  onNavigate: (path: string) => void
}

export function LoginPage({
  user,
  completedCount,
  totalChallenges,
  totalXp,
  onLogin,
  onLogout,
  onNavigate,
}: LoginPageProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string }>({})
  const [statusMessage, setStatusMessage] = useState<string | null>(null)

  const validate = () => {
    const next: { name?: string; email?: string; password?: string } = {}
    if (mode === 'register' && name.trim().length < 2) {
      next.name = 'Nama panggilan minimal 2 karakter.'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Masukkan alamat email yang valid, misalnya nama@email.com.'
    }
    if (password.length < 6) {
      next.password = 'Kata sandi minimal 6 karakter.'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setStatusMessage(null)
    if (!validate()) return

    setSubmitting(true)
    window.setTimeout(() => {
      const displayName =
        mode === 'register'
          ? name.trim()
          : email
              .trim()
              .split('@')[0]
              .replace(/[._-]+/g, ' ')
              .replace(/\b\w/g, (ch) => ch.toUpperCase())
      onLogin({ name: displayName, email: email.trim() })
      setSubmitting(false)
      setStatusMessage(
        mode === 'register'
          ? 'Akun lokal berhasil dibuat di browser ini.'
          : 'Berhasil masuk ke sesi belajar lokal.',
      )
    }, 150)
  }

  return (
    <section className="auth-page" aria-labelledby="auth-heading">
      <div className="container">
        <div className="auth-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <span className="tag-code" style={{ alignSelf: 'flex-start' }}>
              Sesi Akun Lokal
            </span>
            <h1 id="auth-heading" className="system-title">
              Simpan profil belajarmu di browser ini.
            </h1>
            <p className="section-subtitle">
              Profil dan progres XP Kodelab disimpan langsung pada penyimpanan lokal browser
              (localStorage) sehingga kamu dapat melanjutkan 30 misi kapan saja tanpa server
              eksternal.
            </p>
            <div className="mission-goal-box">
              <span className="mission-goal-label">Progres sesi saat ini</span>
              <p style={{ fontSize: '15px' }}>
                <strong>
                  {completedCount}/{totalChallenges}
                </strong>{' '}
                misi selesai, <strong>{totalXp} XP</strong> terkumpul.
              </p>
            </div>
            <div>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => onNavigate('/')}
              >
                Kembali ke Beranda
              </button>
            </div>
          </div>

          <div className="auth-card">
            {user ? (
              <>
                <div>
                  <h2 style={{ fontSize: '22px' }}>Halo, {user.name}</h2>
                  <p className="row-sub" style={{ marginTop: '4px' }}>
                    Masuk sebagai {user.email}
                  </p>
                </div>

                {statusMessage && (
                  <div className="feedback-banner feedback-pass" role="status">
                    <strong>Sesi aktif</strong>
                    <span>{statusMessage}</span>
                  </div>
                )}

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => onNavigate('/quest/python/py-1')}
                  >
                    Lanjut ke Halaman Quest
                  </button>
                  <button type="button" className="btn btn-danger" onClick={onLogout}>
                    Keluar dari Sesi
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="auth-tabs" role="tablist" aria-label="Pilih mode autentikasi">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'login'}
                    className="auth-tab-btn"
                    onClick={() => {
                      setMode('login')
                      setErrors({})
                    }}
                  >
                    Masuk
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'register'}
                    className="auth-tab-btn"
                    onClick={() => {
                      setMode('register')
                      setErrors({})
                    }}
                  >
                    Buat Akun
                  </button>
                </div>

                <form className="auth-form" onSubmit={handleSubmit} noValidate>
                  {mode === 'register' && (
                    <div className="text-input-wrap">
                      <label htmlFor="auth-name" className="field-label">
                        Nama panggilan
                      </label>
                      <input
                        id="auth-name"
                        type="text"
                        autoComplete="name"
                        className={`text-input ${errors.name ? 'input-error' : ''}`}
                        placeholder="Nama Anda"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'auth-name-err' : undefined}
                      />
                      {errors.name && (
                        <span id="auth-name-err" className="field-error" role="alert">
                          {errors.name}
                        </span>
                      )}
                    </div>
                  )}

                  <div className="text-input-wrap">
                    <label htmlFor="auth-email" className="field-label">
                      Alamat email
                    </label>
                    <input
                      id="auth-email"
                      type="email"
                      autoComplete="email"
                      className={`text-input ${errors.email ? 'input-error' : ''}`}
                      placeholder="email@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'auth-email-err' : undefined}
                    />
                    {errors.email && (
                      <span id="auth-email-err" className="field-error" role="alert">
                        {errors.email}
                      </span>
                    )}
                  </div>

                  <div className="text-input-wrap">
                    <label htmlFor="auth-password" className="field-label">
                      Kata sandi
                    </label>
                    <input
                      id="auth-password"
                      type="password"
                      autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                      className={`text-input ${errors.password ? 'input-error' : ''}`}
                      placeholder="Minimal 6 karakter"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      aria-invalid={Boolean(errors.password)}
                      aria-describedby={errors.password ? 'auth-password-err' : undefined}
                    />
                    {errors.password && (
                      <span id="auth-password-err" className="field-error" role="alert">
                        {errors.password}
                      </span>
                    )}
                  </div>

                  <button type="submit" className="btn btn-primary" disabled={submitting}>
                    {submitting
                      ? 'Menyimpan sesi...'
                      : mode === 'login'
                        ? 'Masuk ke Kodelab'
                        : 'Buat Akun Lokal'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
