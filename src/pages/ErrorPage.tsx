interface ErrorPageProps {
  code?: '404' | '500'
  attemptedPath?: string
  errorDetail?: string
  onNavigate: (path: string) => void
  onRetry?: () => void
}

export function ErrorPage({
  code = '404',
  attemptedPath,
  errorDetail,
  onNavigate,
  onRetry,
}: ErrorPageProps) {
  const isServerError = code === '500'

  return (
    <section className="system-page" aria-labelledby="error-page-heading">
      <div className="container">
        <div className="system-card" role="alert">
          <span className="system-code-label">
            KODE {code} / {isServerError ? 'GANGGUAN APLIKASI' : 'HALAMAN TIDAK DITEMUKAN'}
          </span>

          <h1 id="error-page-heading" className="system-title">
            {isServerError
              ? 'Terjadi gangguan saat memuat halaman.'
              : 'Halaman yang kamu buka tidak ditemukan.'}
          </h1>

          <p className="section-subtitle">
            {isServerError
              ? 'Komponen mengalami error tak terduga. Progres belajarmu di penyimpanan lokal tetap aman.'
              : 'Tautan mungkin sudah berpindah atau alamat yang diketik tidak cocok dengan jalur yang tersedia di Kodelab.'}
          </p>

          {attemptedPath && !isServerError && (
            <pre className="console-pre">Alamat diminta: {attemptedPath}</pre>
          )}

          {errorDetail && isServerError && (
            <pre className="console-pre">Detail teknis: {errorDetail}</pre>
          )}

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            <button type="button" className="btn btn-primary" onClick={() => onNavigate('/')}>
              Kembali ke Beranda
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onNavigate('/quest/python/py-1')}
            >
              Buka Misi 1 Python
            </button>
            {onRetry && (
              <button type="button" className="btn btn-ghost" onClick={onRetry}>
                Muat Ulang Komponen
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
