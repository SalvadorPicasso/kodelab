import type { TrackId } from '../data/curriculum'

interface TrackThumbnailProps {
  trackId: TrackId
  completed: number
  total: number
}

const LABELS: Record<TrackId, { badge: string; snippet: string }> = {
  python: { badge: 'PY', snippet: 'for i in range(1, 5):' },
  javascript: { badge: 'JS', snippet: 'nilai.filter(n => n >= 80)' },
  htmlcss: { badge: 'UI', snippet: 'display: grid; gap: 12px;' },
  sql: { badge: 'DB', snippet: 'SELECT nama FROM kursus' },
  cpp: { badge: 'C++', snippet: 'std::cout << luas(6);' },
  go: { badge: 'GO', snippet: 'fmt.Println(tambahXP(a, b))' },
}

export function TrackThumbnail({ trackId, completed, total }: TrackThumbnailProps) {
  const meta = LABELS[trackId]

  return (
    <div className="track-thumb-frame" aria-hidden="true">
      <svg
        className="track-thumb-svg"
        viewBox="0 0 400 200"
        width="400"
        height="200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="400" height="200" fill="var(--surface-alt)" />

        {trackId === 'python' && (
          <g>
            {[0, 1, 2, 3, 4].map((idx) => (
              <rect
                key={idx}
                x={36 + idx * 14}
                y={34 + idx * 24}
                width={210 - idx * 18}
                height="12"
                rx="4"
                fill={idx < completed ? 'var(--success)' : idx === 0 ? 'var(--primary)' : 'var(--border-control)'}
                fillOpacity={idx < completed || idx === 0 ? '0.9' : '0.35'}
              />
            ))}
          </g>
        )}

        {trackId === 'javascript' && (
          <g>
            <path
              d="M44 132 C108 56, 178 152, 246 72 C282 32, 326 112, 356 84"
              stroke="var(--border-control)"
              strokeWidth="2"
              strokeOpacity="0.6"
            />
            {[
              [44, 132],
              [122, 86],
              [194, 114],
              [266, 66],
              [344, 92],
            ].map(([cx, cy], idx) => (
              <circle
                key={idx}
                cx={cx}
                cy={cy}
                r={idx < completed ? 10 : 8}
                fill={idx < completed ? 'var(--success)' : idx === 1 ? 'var(--primary)' : 'var(--surface)'}
                stroke={idx < completed ? 'var(--success)' : 'var(--border-control)'}
                strokeWidth="2"
              />
            ))}
          </g>
        )}

        {trackId === 'htmlcss' && (
          <g>
            <rect x="44" y="34" width="312" height="28" rx="6" fill="var(--surface)" stroke="var(--border-control)" />
            <rect x="44" y="74" width="148" height="72" rx="6" fill="var(--primary)" fillOpacity="0.16" stroke="var(--primary)" />
            <rect x="204" y="74" width="152" height="32" rx="6" fill="var(--surface)" stroke="var(--border-control)" />
            <rect x="204" y="114" width="152" height="32" rx="6" fill="var(--surface)" stroke="var(--border-control)" />
          </g>
        )}

        {trackId === 'sql' && (
          <g>
            {[0, 1, 2, 3].map((row) => (
              <g key={row}>
                <rect
                  x="44"
                  y={36 + row * 28}
                  width="312"
                  height="20"
                  rx="4"
                  fill={row === 0 ? 'var(--primary)' : 'var(--surface)'}
                  fillOpacity={row === 0 ? '0.18' : '1'}
                  stroke={row === 0 ? 'var(--primary)' : 'var(--border-control)'}
                />
                <line
                  x1="138"
                  y1={36 + row * 28}
                  x2="138"
                  y2={56 + row * 28}
                  stroke="var(--border-control)"
                  strokeOpacity="0.5"
                />
                <line
                  x1="274"
                  y1={36 + row * 28}
                  x2="274"
                  y2={56 + row * 28}
                  stroke="var(--border-control)"
                  strokeOpacity="0.5"
                />
              </g>
            ))}
          </g>
        )}

        {trackId === 'cpp' && (
          <g>
            {[0, 1, 2, 3, 4, 5].map((col) =>
              [0, 1, 2].map((row) => {
                const idx = row * 6 + col
                const active = idx < completed * 2 || (row === 1 && col === 2)
                return (
                  <rect
                    key={`${col}-${row}`}
                    x={44 + col * 52}
                    y={38 + row * 38}
                    width="42"
                    height="28"
                    rx="4"
                    fill={active ? 'var(--primary)' : 'var(--surface)'}
                    fillOpacity={active ? '0.22' : '1'}
                    stroke={active ? 'var(--primary)' : 'var(--border-control)'}
                  />
                )
              }),
            )}
          </g>
        )}

        {trackId === 'go' && (
          <g>
            {[0, 1, 2].map((lane) => (
              <g key={lane}>
                <line
                  x1="44"
                  y1={56 + lane * 38}
                  x2="356"
                  y2={56 + lane * 38}
                  stroke="var(--border-control)"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                />
                <rect
                  x={76 + lane * 68}
                  y={44 + lane * 38}
                  width="64"
                  height="24"
                  rx="6"
                  fill={lane < completed ? 'var(--success)' : lane === 1 ? 'var(--primary)' : 'var(--surface)'}
                  stroke={lane < completed ? 'var(--success)' : lane === 1 ? 'var(--primary)' : 'var(--border-control)'}
                />
              </g>
            ))}
          </g>
        )}
      </svg>

      <div className="track-thumb-overlay">
        <span className="track-thumb-badge">{meta.badge}</span>
        <code className="track-thumb-code">{meta.snippet}</code>
        <span className="track-thumb-count">
          {completed}/{total}
        </span>
      </div>
    </div>
  )
}
