import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { TRACKS, type TrackId } from '../data/curriculum'

interface DotLatticeCanvasProps {
  activeTrack: TrackId
  onSelectTrack?: (trackId: TrackId) => void
  theme: 'light' | 'dark'
  completedCount: number
  totalChallenges: number
  compact?: boolean
}

export function DotLatticeCanvas({
  activeTrack,
  onSelectTrack,
  theme,
  completedCount,
  totalChallenges,
  compact = false,
}: DotLatticeCanvasProps) {
  const hostRef = useRef<HTMLDivElement | null>(null)
  const activeTrackRef = useRef<TrackId>(activeTrack)
  const themeRef = useRef<'light' | 'dark'>(theme)
  const completedRef = useRef<number>(completedCount)
  const pausedRef = useRef<boolean>(false)

  const [isPaused, setIsPaused] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  const [webglError, setWebglError] = useState<string | null>(null)

  activeTrackRef.current = activeTrack
  themeRef.current = theme
  completedRef.current = completedCount
  pausedRef.current = isPaused

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false })
    } catch {
      setWebglError('Browser tidak mendukung WebGL. Pratinjau 3D ditampilkan dalam mode statis.')
      return
    }

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, compact ? 16 / 9 : 4 / 3, 0.1, 100)
    camera.position.set(0, compact ? 5.6 : 6.2, compact ? 8.8 : 9.6)
    camera.lookAt(0, 0, 0)

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    host.appendChild(renderer.domElement)

    const gridCols = compact ? 8 : 10
    const gridRows = compact ? 6 : 10
    const count = gridCols * gridRows

    const geometry = new THREE.SphereGeometry(compact ? 0.18 : 0.16, 16, 16)
    const material = new THREE.MeshStandardMaterial({
      roughness: 0.45,
      metalness: 0.15,
    })
    const mesh = new THREE.InstancedMesh(geometry, material, count)
    scene.add(mesh)

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9)
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.95)
    dirLight.position.set(6, 12, 8)
    scene.add(ambientLight, dirLight)

    const dummy = new THREE.Object3D()
    const baseColor = new THREE.Color()
    const accentColor = new THREE.Color()
    const doneColor = new THREE.Color()
    const pointer = { x: 0, y: 0, active: false }

    const handlePointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
      pointer.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1)
      pointer.active = true
    }

    const handlePointerLeave = () => {
      pointer.active = false
    }

    renderer.domElement.addEventListener('pointermove', handlePointerMove)
    renderer.domElement.addEventListener('pointerleave', handlePointerLeave)

    const resize = () => {
      const width = host.clientWidth || 400
      const height = host.clientHeight || 260
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height, false)
    }

    resize()
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(host)

    let simTime = 0
    let lastTs = performance.now()
    let rafId = 0

    const renderFrame = (ts: number) => {
      const dt = Math.min((ts - lastTs) / 1000, 0.05)
      lastTs = ts
      if (!pausedRef.current) {
        simTime += dt
      }

      const dark = themeRef.current === 'dark'
      scene.background = new THREE.Color(dark ? 0x121218 : 0xf3f3f6)
      baseColor.setHex(dark ? 0x52525b : 0x3f3f46)
      accentColor.setHex(dark ? 0x818cf8 : 0x4f46e5)
      doneColor.setHex(dark ? 0x34d399 : 0x047857)

      const track = activeTrackRef.current
      const litNodes = Math.round((completedRef.current / Math.max(totalChallenges, 1)) * count)

      let idx = 0
      for (let r = 0; r < gridRows; r++) {
        for (let c = 0; c < gridCols; c++) {
          const nx = (c - (gridCols - 1) / 2) * 0.72
          const nz = (r - (gridRows - 1) / 2) * 0.72
          let ny = 0

          if (track === 'python') {
            ny = Math.sin(nx * 0.85 + simTime * 1.4) * Math.cos(nz * 0.75 + simTime * 0.9) * 0.95
          } else if (track === 'javascript') {
            const angle = Math.atan2(nz, nx)
            const dist = Math.hypot(nx, nz)
            ny = Math.sin(dist * 1.25 - simTime * 2.0 + angle * 2) * 0.85
          } else if (track === 'htmlcss') {
            const blockX = Math.floor(c / Math.max(1, Math.floor(gridCols / 2)))
            const blockZ = Math.floor(r / Math.max(1, Math.floor(gridRows / 2)))
            ny = ((blockX + blockZ) % 2 === 0 ? 0.55 : -0.35) + Math.sin(simTime * 1.2 + c * 0.3) * 0.16
          } else if (track === 'sql') {
            ny = (r - (gridRows - 1) / 2) * 0.24 + Math.sin(nx * 0.9 + simTime * 1.1) * 0.25
          } else if (track === 'cpp') {
            const ring = Math.max(Math.abs(nx), Math.abs(nz))
            ny = Math.cos(ring * 1.3 - simTime * 1.7) * 0.75
          } else {
            ny = Math.sin(nx * 1.35 - simTime * 1.8) * 0.55 + (r % 2 === 0 ? 0.22 : -0.22)
          }

          if (pointer.active) {
            const dx = nx - pointer.x * 3.4
            const dz = nz + pointer.y * 3.4
            const d = Math.hypot(dx, dz)
            if (d < 2.2) {
              ny += (1 - d / 2.2) * 1.1
            }
          }

          dummy.position.set(nx, ny, nz)
          const scale = 0.85 + Math.max(0, ny + 0.8) * 0.22
          dummy.scale.setScalar(scale)
          dummy.updateMatrix()
          mesh.setMatrixAt(idx, dummy.matrix)

          if (idx < litNodes) {
            mesh.setColorAt(idx, doneColor)
          } else if (ny > 0.45) {
            mesh.setColorAt(idx, accentColor)
          } else {
            mesh.setColorAt(idx, baseColor)
          }
          idx++
        }
      }

      mesh.instanceMatrix.needsUpdate = true
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true

      mesh.rotation.y = Math.sin(simTime * 0.32) * 0.28
      renderer.render(scene, camera)
      rafId = requestAnimationFrame(renderFrame)
    }

    rafId = requestAnimationFrame(renderFrame)

    return () => {
      cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      renderer.domElement.removeEventListener('pointermove', handlePointerMove)
      renderer.domElement.removeEventListener('pointerleave', handlePointerLeave)
      geometry.dispose()
      material.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement)
      }
    }
  }, [compact, totalChallenges])

  const currentTrackObj = TRACKS.find((t) => t.id === activeTrack) ?? TRACKS[0]

  return (
    <div className="lattice-card">
      <div
        className={`lattice-stage ${compact ? 'lattice-stage-compact' : ''}`}
        role="img"
        aria-label={`Visualisasi kisi titik 3D interaktif untuk jalur ${currentTrackObj.name}.`}
      >
        <div ref={hostRef} className="lattice-canvas-host" />
        {webglError && (
          <div className="lattice-fallback" role="status">
            <strong>Mode statis aktif</strong>
            <p>{webglError}</p>
          </div>
        )}
      </div>

      <div className="lattice-toolbar">
        {onSelectTrack ? (
          <div className="lattice-lang-group" role="group" aria-label="Pilih pola bahasa 3D">
            {TRACKS.map((track) => (
              <button
                key={track.id}
                type="button"
                className="chip"
                aria-pressed={activeTrack === track.id}
                onClick={() => onSelectTrack(track.id)}
              >
                {track.shortLabel}
              </button>
            ))}
          </div>
        ) : (
          <span className="row-sub">
            Progres jalur {currentTrackObj.shortLabel}: {completedCount}/{totalChallenges} misi
          </span>
        )}

        <button
          type="button"
          className="btn btn-secondary btn-sm"
          aria-pressed={isPaused}
          onClick={() => setIsPaused((prev) => !prev)}
        >
          {isPaused ? 'Putar 3D' : 'Jeda 3D'}
        </button>
      </div>

      {!compact && (
        <p className="lattice-caption">
          {currentTrackObj.latticeNote} Titik hijau bertambah mengikuti misi selesai ({completedCount}/
          {totalChallenges}).
        </p>
      )}
    </div>
  )
}
