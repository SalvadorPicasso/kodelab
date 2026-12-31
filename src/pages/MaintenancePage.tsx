import { useState } from 'react'

interface MaintenancePageProps {
  onNavigate: (path: string) => void
}

export function MaintenancePage({ onNavigate }: MaintenancePageProps) {
  const [checkedAt, setCheckedAt] = useState<string | null>(null)
  const [checking, setChecking] = useState(false)

  const handleCheckStatus = () => {
    setChecking(true)
    window.setTimeout(() => {
      const now = new Date()
      setCheckedAt(
        now.toLocaleTimeString('id-ID', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }),
      )
      setChecking(false)
    }, 150)
  }

  return (
    <section className="system-page" aria-labelledby="maintenance-heading">
      <div className="container">
        <div className="system-card">
          <div className="track-meta-row">
            <span className="system-code-label">STATUS 503 / PEMELIHARAAN TERJADWAL</span>
            <span className="status-pill status-pill-todo">Mode Pemeliharaan</span>
          </div>

          <h1 id="maintenance-heading" className="system-title">
            Sistem sedang dalam pemeliharaan berkala.
          </h1>

          <p className="section-subtitle">
            Kami memperbarui katalog misi dan stabilitas runner bahasa. Selama jendela pemeliharaan
            berlangsung, latihan lokal di browser tetap dapat dibuka melalui tombol di bawah.
          </p>

          <ul className="status-checklist" aria-label="Status komponen layanan">
            <li>
              <span className="row-title">Editor Kode &amp; Runner 6 Bahasa (Lokal)</span>
              <span className="status-pill status-pill-done">Berjalan</span>
            </li>
            <li>
              <span className="row-title">Penyimpanan Progres Browser (localStorage)</span>
              <span className="status-pill status-pill-done">Berjalan</span>
            </li>
            <li>
              <span className="row-title">Pembaruan Konten &amp; Sinkronisasi Server</span>
              <span className="status-pill status-pill-todo">Dalam pemeliharaan</span>
            </li>
          </ul>

          {checkedAt && (
            <div className="feedback-banner feedback-idle" role="status">
              <strong>Pemeriksaan terakhir pukul {checkedAt}</strong>
              <span>Runner lokal aktif; pemeliharaan layanan sinkronisasi masih berlangsung.</span>
            </div>
          )}

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleCheckStatus}
              disabled={checking}
            >
              {checking ? 'Memeriksa status...' : 'Periksa Status Sekarang'}
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => onNavigate('/')}>
              Kembali ke Beranda
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => onNavigate('/quest/python/py-1')}
            >
              Buka Quest Lokal
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
