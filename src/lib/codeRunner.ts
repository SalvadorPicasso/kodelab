import { SQL_TABLE_ROWS, type TrackId } from '../data/curriculum'

export interface SqlTableResult {
  columns: string[]
  rows: Array<Record<string, string | number>>
}

export interface RunResult {
  passed: boolean
  summary: string
  detail: string
  stdout: string[]
  htmlPreview?: string
  sqlTable?: SqlTableResult
  error?: string
}

function evalSafeExpr(expr: string, env: Record<string, unknown>): unknown {
  const trimmed = expr.trim()
  if (!trimmed) throw new Error('Ekspresi kosong.')
  const keys = Object.keys(env)
  const values = Object.values(env)
  const fn = new Function(...keys, `"use strict"; return (${trimmed});`)
  return fn(...values)
}

function normalizePyBool(expr: string): string {
  return expr
    .replace(/\band\b/g, '&&')
    .replace(/\bor\b/g, '||')
    .replace(/\bnot\b/g, '!')
    .replace(/\bTrue\b/g, 'true')
    .replace(/\bFalse\b/g, 'false')
}

function execPythonStmt(
  stmt: string,
  env: Record<string, unknown>,
  stdout: string[],
): { returned?: unknown } {
  const returnMatch = /^return\s+(.+)$/.exec(stmt)
  if (returnMatch) {
    return { returned: evalSafeExpr(normalizePyBool(returnMatch[1]), env) }
  }

  const printMatch = /^print\((.*)\)$/.exec(stmt)
  if (printMatch) {
    const val = evalSafeExpr(normalizePyBool(printMatch[1]), env)
    stdout.push(String(val))
    return {}
  }

  const assignMatch = /^([a-zA-Z_][a-zA-Z0-9_]*)\s*=\s*(.+)$/.exec(stmt)
  if (assignMatch) {
    const [, name, expr] = assignMatch
    env[name] = evalSafeExpr(normalizePyBool(expr), env)
    return {}
  }

  throw new Error(`Sintaks Python tidak dikenali pada baris: "${stmt}"`)
}

function runPythonMini(code: string): { stdout: string[]; env: Record<string, unknown> } {
  const lines = code.replace(/\r\n/g, '\n').split('\n')
  const env: Record<string, unknown> = {}
  const stdout: string[] = []

  let i = 0
  while (i < lines.length) {
    const trimmed = lines[i].trim()
    if (!trimmed || trimmed.startsWith('#')) {
      i++
      continue
    }

    const defMatch = /^def\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*\(([^)]*)\)\s*:$/.exec(trimmed)
    if (defMatch) {
      const fnName = defMatch[1]
      const params = defMatch[2]
        .split(',')
        .map((p) => p.trim())
        .filter(Boolean)
      const body: string[] = []
      i++
      while (i < lines.length && (/^\s+/.test(lines[i]) || lines[i].trim() === '')) {
        if (lines[i].trim()) body.push(lines[i].trim())
        i++
      }
      env[fnName] = (...args: unknown[]) => {
        const localEnv: Record<string, unknown> = { ...env }
        params.forEach((p, idx) => {
          localEnv[p] = args[idx]
        })
        for (const bStmt of body) {
          const res = execPythonStmt(bStmt, localEnv, stdout)
          if ('returned' in res) return res.returned
        }
        return undefined
      }
      continue
    }

    const forMatch = /^for\s+([a-zA-Z_][a-zA-Z0-9_]*)\s+in\s+range\(([^)]+)\)\s*:$/.exec(trimmed)
    if (forMatch) {
      const varName = forMatch[1]
      const rangeArgs = forMatch[2]
        .split(',')
        .map((part) => Number(evalSafeExpr(part, env)))
      const start = rangeArgs.length === 1 ? 0 : rangeArgs[0]
      const end = rangeArgs.length === 1 ? rangeArgs[0] : rangeArgs[1]
      const step = rangeArgs.length >= 3 ? rangeArgs[2] : 1
      const body: string[] = []
      i++
      while (i < lines.length && (/^\s+/.test(lines[i]) || lines[i].trim() === '')) {
        if (lines[i].trim()) body.push(lines[i].trim())
        i++
      }
      if (step === 0 || Math.abs(end - start) > 200) {
        throw new Error('Rentang range() terlalu besar atau step bernilai 0.')
      }
      for (let v = start; step > 0 ? v < end : v > end; v += step) {
        env[varName] = v
        for (const bStmt of body) {
          execPythonStmt(bStmt, env, stdout)
        }
      }
      continue
    }

    const ifMatch = /^if\s+(.+):$/.exec(trimmed)
    if (ifMatch) {
      const condVal = Boolean(evalSafeExpr(normalizePyBool(ifMatch[1]), env))
      const ifBody: string[] = []
      const elseBody: string[] = []
      i++
      while (i < lines.length && (/^\s+/.test(lines[i]) || lines[i].trim() === '')) {
        if (lines[i].trim()) ifBody.push(lines[i].trim())
        i++
      }
      if (i < lines.length && /^else\s*:$/.test(lines[i].trim())) {
        i++
        while (i < lines.length && (/^\s+/.test(lines[i]) || lines[i].trim() === '')) {
          if (lines[i].trim()) elseBody.push(lines[i].trim())
          i++
        }
      }
      const chosen = condVal ? ifBody : elseBody
      for (const stmt of chosen) {
        execPythonStmt(stmt, env, stdout)
      }
      continue
    }

    execPythonStmt(trimmed, env, stdout)
    i++
  }

  return { stdout, env }
}

function runPythonChallenge(code: string, challengeId: string): RunResult {
  try {
    const { stdout, env } = runPythonMini(code)
    if (challengeId === 'py-1') {
      const nama = typeof env.nama === 'string' ? env.nama.trim() : ''
      const expected = `Halo, ${nama}`
      const ok = nama.length > 0 && stdout.some((line) => line.trim() === expected)
      return {
        passed: ok,
        stdout,
        summary: ok ? 'Lulus! Sapaan Python tercetak dengan benar.' : 'Output belum sesuai target.',
        detail: ok
          ? `Variabel nama berisi "${nama}" dan print() mencetak "${expected}".`
          : 'Isi variabel nama dengan teks non-kosong lalu cetak "Halo, " + nama.',
      }
    }
    if (challengeId === 'py-2') {
      const ok = env.total === 155 && stdout.some((line) => line.trim() === '155')
      return {
        passed: ok,
        stdout,
        summary: ok ? 'Lulus! Penjumlahan variabel menghasilkan 155.' : 'Nilai total belum tepat.',
        detail: ok
          ? 'Variabel total menyimpan 155 dan dicetak ke konsol.'
          : 'Pastikan total = skor_awal + bonus lalu cetak print(total).',
      }
    }
    if (challengeId === 'py-3') {
      const hasIf = /\bif\b/.test(code) && /\belse\b/.test(code)
      const ok = hasIf && stdout.some((line) => line.trim() === 'Naik Level')
      return {
        passed: ok,
        stdout,
        summary: ok ? 'Lulus! Percabangan if/else berjalan tepat.' : 'Kondisi if/else belum lengkap.',
        detail: ok
          ? 'Blok if xp >= 150 mencetak "Naik Level" dan blok else tersedia.'
          : 'Gunakan struktur if xp >= 150: dan else: untuk mencetak "Naik Level".',
      }
    }
    if (challengeId === 'py-4') {
      const usesFor = /\bfor\b/.test(code) && /\brange\s*\(/.test(code)
      const ok = usesFor && stdout.join(',') === '1,2,3,4'
      return {
        passed: ok,
        stdout,
        summary: ok ? 'Lulus! For loop mencetak 1 sampai 4 berurutan.' : 'Hasil perulangan belum tepat.',
        detail: ok
          ? 'range(1, 5) menghasilkan empat baris output: 1, 2, 3, 4.'
          : 'Gunakan for i in range(1, 5): dan print(i) agar tercetak 1, 2, 3, 4.',
      }
    }
    if (challengeId === 'py-5') {
      const fn = env.gandakan as ((n: number) => number) | undefined
      const fnOk = typeof fn === 'function' && fn(45) === 90 && fn(12) === 24
      const ok = fnOk && stdout.some((line) => line.trim() === '90')
      return {
        passed: ok,
        stdout,
        summary: ok ? 'Lulus! Fungsi gandakan() mengembalikan nilai dua kali lipat.' : 'Fungsi gandakan() belum tepat.',
        detail: ok
          ? 'gandakan(45) mengembalikan 90 dan gandakan(12) mengembalikan 24.'
          : 'Pastikan return poin * 2 berada di dalam def gandakan(poin): dan cetak gandakan(45).',
      }
    }
    return {
      passed: false,
      stdout,
      summary: 'Misi Python tidak ditemukan.',
      detail: 'Pilih misi dari daftar untuk menjalankan pemeriksaan.',
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Kesalahan saat menjalankan kode Python.'
    return {
      passed: false,
      stdout: [],
      summary: 'Kode Python menghasilkan error.',
      detail: message,
      error: message,
    }
  }
}

function runJavaScriptChallenge(code: string, challengeId: string): RunResult {
  const stdout: string[] = []
  const sandboxConsole = {
    log: (...args: unknown[]) => {
      stdout.push(args.map((a) => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' '))
    },
  }

  try {
    if (challengeId === 'js-1') {
      const runner = new Function('console', `"use strict";\n${code}`)
      runner(sandboxConsole)
      const ok = stdout.some((line) => line.trim() === 'Belajar JavaScript')
      return {
        passed: ok,
        stdout,
        summary: ok ? 'Lulus! Output konsol JavaScript sesuai.' : 'Output konsol belum cocok.',
        detail: ok
          ? 'console.log() mencetak "Belajar JavaScript".'
          : 'Pastikan console.log() mencetak tepat teks "Belajar JavaScript".',
      }
    }

    if (challengeId === 'js-2') {
      const runner = new Function(
        'console',
        `"use strict";\n${code}\nreturn typeof hitungSkor === 'function' ? hitungSkor : null;`,
      )
      const fn = runner(sandboxConsole) as ((a: number, b: number) => number) | null
      if (!fn) {
        return {
          passed: false,
          stdout,
          summary: 'Fungsi hitungSkor tidak ditemukan.',
          detail: 'Pastikan nama fungsi tetap hitungSkor(poin, pengali).',
        }
      }
      const r1 = fn(25, 3)
      const r2 = fn(10, 4)
      const ok = r1 === 75 && r2 === 40
      return {
        passed: ok,
        stdout,
        summary: ok ? 'Lulus! Fungsi hitungSkor lolos dua uji nilai.' : 'Hasil return fungsi belum tepat.',
        detail: ok
          ? 'hitungSkor(25, 3) = 75 dan hitungSkor(10, 4) = 40.'
          : `Hasil saat ini: hitungSkor(25, 3) = ${String(r1)}, hitungSkor(10, 4) = ${String(r2)}.`,
      }
    }

    if (challengeId === 'js-3') {
      const runner = new Function('console', `"use strict";\n${code}`)
      runner(sandboxConsole)
      const usesFilter = /\.filter\s*\(/.test(code)
      const ok = stdout.some((line) => line.trim() === '3') && usesFilter
      return {
        passed: ok,
        stdout,
        summary: ok ? 'Lulus! Array berhasil disaring dengan filter().' : 'Penyaringan array belum sesuai.',
        detail: ok
          ? 'Ada 3 nilai >= 80 yang lolos filter (82, 91, 88).'
          : 'Gunakan nilai.filter((n) => n >= 80) lalu cetak lulus.length agar muncul angka 3.',
      }
    }

    if (challengeId === 'js-4') {
      const runner = new Function('console', `"use strict";\n${code}`)
      runner(sandboxConsole)
      const usesMap = /\.map\s*\(/.test(code)
      const ok = usesMap && stdout.some((line) => line.trim() === '20,40,60')
      return {
        passed: ok,
        stdout,
        summary: ok ? 'Lulus! Transformasi array dengan map() tepat.' : 'Output map() belum sesuai.',
        detail: ok
          ? 'Setiap angka pada [10, 20, 30] dikali dua menjadi 20,40,60.'
          : 'Gunakan dasar.map((n) => n * 2) lalu cetak ganda.join(",").',
      }
    }

    if (challengeId === 'js-5') {
      const runner = new Function('console', `"use strict";\n${code}`)
      runner(sandboxConsole)
      const ok = stdout.some((line) => line.trim() === 'Bima - Lv.4')
      return {
        passed: ok,
        stdout,
        summary: ok ? 'Lulus! Properti objek pemain terbaca dengan benar.' : 'Isi objek pemain belum tepat.',
        detail: ok
          ? 'Objek mencetak "Bima - Lv.4" ke konsol.'
          : 'Isi properti nama: "Bima" dan level: 4 pada objek pemain.',
      }
    }

    return {
      passed: false,
      stdout,
      summary: 'Misi JavaScript tidak ditemukan.',
      detail: 'Pilih misi JavaScript yang tersedia.',
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Error saat mengeksekusi JavaScript.'
    return {
      passed: false,
      stdout,
      summary: 'Kode JavaScript menghasilkan error.',
      detail: message,
      error: message,
    }
  }
}

function runHtmlCssChallenge(code: string, challengeId: string): RunResult {
  const parser = new DOMParser()
  const doc = parser.parseFromString(code, 'text/html')
  const styles = Array.from(doc.querySelectorAll('style'))
    .map((s) => s.textContent ?? '')
    .join('\n')

  const previewDoc = `<!doctype html><html lang="id"><head><meta charset="utf-8"><style>body{margin:16px;background:#ffffff;color:#0a0a0a;font-family:sans-serif;}</style></head><body>${code}</body></html>`

  if (challengeId === 'hc-1') {
    const article = doc.querySelector('article.kartu')
    const h2 = article?.querySelector('h2')
    const p = article?.querySelector('p')
    const ok = Boolean(article && h2?.textContent?.trim() && p?.textContent?.trim())
    return {
      passed: ok,
      stdout: [
        `article.kartu: ${article ? 'ditemukan' : 'belum ada'}`,
        `h2: ${h2?.textContent?.trim() ? 'terisi' : 'kosong'}`,
        `p: ${p?.textContent?.trim() ? 'terisi' : 'kosong'}`,
      ],
      htmlPreview: previewDoc,
      summary: ok ? 'Lulus! Struktur kartu HTML semantik sudah lengkap.' : 'Elemen semantik di dalam kartu belum lengkap.',
      detail: ok
        ? 'Judul h2 dan paragraf p terdeteksi di dalam article.kartu.'
        : 'Pastikan ada <h2> dan <p> berisi teks di dalam <article class="kartu">.',
    }
  }

  if (challengeId === 'hc-2') {
    const hasBg = /\.tombol-aksi[\s\S]*?background(?:-color)?\s*:\s*#?4f46e5/i.test(styles)
    const hasColor = /\.tombol-aksi[\s\S]*?color\s*:\s*(#fafafa|#fff|#ffffff|white)/i.test(styles)
    const hasPadding = /\.tombol-aksi[\s\S]*?padding\s*:\s*[^;]+/i.test(styles)
    const ok = hasBg && hasColor && hasPadding
    return {
      passed: ok,
      stdout: [
        `background #4f46e5: ${hasBg ? 'ya' : 'belum'}`,
        `color teks terang: ${hasColor ? 'ya' : 'belum'}`,
        `padding: ${hasPadding ? 'ya' : 'belum'}`,
      ],
      htmlPreview: previewDoc,
      summary: ok ? 'Lulus! Tombol aksi sudah memiliki gaya sesuai spesifikasi.' : 'Properti CSS tombol belum lengkap.',
      detail: ok
        ? 'Aturan background, color, dan padding pada .tombol-aksi aktif di pratinjau.'
        : 'Tambahkan background: #4f46e5; color: #fafafa; dan padding: 10px 16px; pada .tombol-aksi.',
    }
  }

  if (challengeId === 'hc-3') {
    const hasFlex = /\.baris-kartu[\s\S]*?display\s*:\s*flex/i.test(styles)
    const hasGap = /\.baris-kartu[\s\S]*?gap\s*:\s*\d+/i.test(styles)
    const ok = hasFlex && hasGap
    return {
      passed: ok,
      stdout: [`display: flex -> ${hasFlex ? 'aktif' : 'belum'}`, `gap -> ${hasGap ? 'aktif' : 'belum'}`],
      htmlPreview: previewDoc,
      summary: ok ? 'Lulus! Tata letak Flexbox dan jarak gap aktif.' : 'Aturan Flexbox belum lengkap.',
      detail: ok
        ? 'Ketiga kotak tersusun sejajar dengan jarak rapi.'
        : 'Tambahkan display: flex; dan gap: 12px; di dalam selektor .baris-kartu.',
    }
  }

  if (challengeId === 'hc-4') {
    const hasGrid = /\.papan-grid[\s\S]*?display\s*:\s*grid/i.test(styles)
    const hasCols = /\.papan-grid[\s\S]*?grid-template-columns\s*:\s*(repeat\(\s*2\s*,|1fr\s+1fr)/i.test(styles)
    const hasGap = /\.papan-grid[\s\S]*?gap\s*:\s*\d+/i.test(styles)
    const ok = hasGrid && hasCols && hasGap
    return {
      passed: ok,
      stdout: [
        `display: grid -> ${hasGrid ? 'aktif' : 'belum'}`,
        `grid-template-columns 2 kolom -> ${hasCols ? 'aktif' : 'belum'}`,
        `gap -> ${hasGap ? 'aktif' : 'belum'}`,
      ],
      htmlPreview: previewDoc,
      summary: ok ? 'Lulus! CSS Grid dua kolom aktif.' : 'Aturan CSS Grid belum lengkap.',
      detail: ok
        ? 'Keempat modul tertata dalam grid dua kolom rapi.'
        : 'Tambahkan display: grid;, grid-template-columns: repeat(2, 1fr);, dan gap: 12px; pada .papan-grid.',
    }
  }

  if (challengeId === 'hc-5') {
    const hasTransition = /\.kartu-link[\s\S]*?transition\s*:\s*[^;]+/i.test(styles)
    const hasHover = /\.kartu-link:hover[\s\S]*?border-color\s*:\s*#?4f46e5/i.test(styles)
    const ok = hasTransition && hasHover
    return {
      passed: ok,
      stdout: [
        `transition pada .kartu-link -> ${hasTransition ? 'aktif' : 'belum'}`,
        `.kartu-link:hover border-color -> ${hasHover ? 'aktif' : 'belum'}`,
      ],
      htmlPreview: previewDoc,
      summary: ok ? 'Lulus! Efek hover dan transisi kartu aktif.' : 'Aturan hover atau transisi belum lengkap.',
      detail: ok
        ? 'Tautan kartu kini merespons kursor dengan transisi warna bingkai halus.'
        : 'Tambahkan transition pada .kartu-link dan blok .kartu-link:hover { border-color: #4f46e5; }.',
    }
  }

  return {
    passed: false,
    stdout: [],
    htmlPreview: previewDoc,
    summary: 'Misi HTML/CSS tidak dikenali.',
    detail: 'Pilih misi dari daftar di sebelah kiri.',
  }
}

function runSqlChallenge(code: string, challengeId: string): RunResult {
  const cleaned = code.trim().replace(/;+\s*$/, '').replace(/\s+/g, ' ')

  const countMatch =
    /^SELECT\s+COUNT\(\*\)\s+FROM\s+kursus(?:\s+WHERE\s+([a-zA-Z_]+)\s*(=|>=|<=|>|<)\s*(?:'([^']+)'|"([^"]+)"|(\d+)))?$/i.exec(
      cleaned,
    )
  if (countMatch) {
    let rows = [...SQL_TABLE_ROWS]
    const [, whereCol, whereOp, s1, s2, numVal] = countMatch
    if (whereCol && whereOp) {
      rows = filterSqlRows(rows, whereCol.toLowerCase(), whereOp, s1 ?? s2 ?? numVal)
    }
    const sqlTable: SqlTableResult = {
      columns: ['count'],
      rows: [{ count: rows.length }],
    }
    const ok = challengeId === 'sql-5' && rows.length === SQL_TABLE_ROWS.length
    return {
      passed: ok,
      stdout: [`COUNT(*) = ${rows.length}`],
      sqlTable,
      summary: ok ? 'Lulus! COUNT(*) menghitung seluruh 6 kursus.' : 'Query COUNT(*) berjalan, tetapi belum cocok dengan misi ini.',
      detail: ok
        ? 'Tabel mengembalikan 1 baris agregasi dengan nilai 6.'
        : 'Periksa kembali kolom atau filter yang diminta oleh misi aktif.',
    }
  }

  const match =
    /^SELECT\s+(.+?)\s+FROM\s+kursus(?:\s+WHERE\s+([a-zA-Z_]+)\s*(=|>=|<=|>|<)\s*(?:'([^']+)'|"([^"]+)"|(\d+)))?(?:\s+ORDER\s+BY\s+([a-zA-Z_]+)(?:\s+(ASC|DESC))?)?(?:\s+LIMIT\s+(\d+))?$/i.exec(
      cleaned,
    )

  if (!match) {
    return {
      passed: false,
      stdout: [],
      summary: 'Sintaks SQL tidak valid untuk tabel kursus.',
      detail:
        "Gunakan format: SELECT kolom FROM kursus [WHERE kolom = 'nilai' atau xp >= 450] [ORDER BY kolom ASC|DESC] [LIMIT angka]",
      error: 'Format query tidak dikenali.',
    }
  }

  const [, rawCols, whereCol, whereOp, strVal1, strVal2, numVal, orderCol, orderDir, limitStr] = match
  const allCols = Object.keys(SQL_TABLE_ROWS[0])
  const selectedCols =
    rawCols.trim() === '*'
      ? allCols
      : rawCols
          .split(',')
          .map((c) => c.trim().toLowerCase())
          .filter(Boolean)

  for (const col of selectedCols) {
    if (!allCols.includes(col)) {
      return {
        passed: false,
        stdout: [],
        summary: `Kolom "${col}" tidak ada di tabel kursus.`,
        detail: `Kolom yang tersedia: ${allCols.join(', ')}.`,
        error: `Kolom tidak dikenal: ${col}`,
      }
    }
  }

  let rows = [...SQL_TABLE_ROWS]

  if (whereCol && whereOp) {
    const colKey = whereCol.toLowerCase()
    if (!allCols.includes(colKey)) {
      return {
        passed: false,
        stdout: [],
        summary: `Kolom WHERE "${colKey}" tidak ditemukan.`,
        detail: `Kolom yang tersedia: ${allCols.join(', ')}.`,
        error: `Kolom tidak dikenal: ${colKey}`,
      }
    }
    rows = filterSqlRows(rows, colKey, whereOp, strVal1 ?? strVal2 ?? numVal)
  }

  if (orderCol) {
    const colKey = orderCol.toLowerCase()
    const dir = (orderDir ?? 'ASC').toUpperCase()
    rows.sort((a, b) => {
      const av = a[colKey]
      const bv = b[colKey]
      if (typeof av === 'number' && typeof bv === 'number') {
        return dir === 'DESC' ? bv - av : av - bv
      }
      return dir === 'DESC'
        ? String(bv).localeCompare(String(av))
        : String(av).localeCompare(String(bv))
    })
  }

  if (limitStr) {
    rows = rows.slice(0, Number(limitStr))
  }

  const projected = rows.map((row) => {
    const out: Record<string, string | number> = {}
    for (const col of selectedCols) {
      out[col] = row[col]
    }
    return out
  })

  const sqlTable: SqlTableResult = { columns: selectedCols, rows: projected }

  if (challengeId === 'sql-1') {
    const ok =
      selectedCols.includes('nama') &&
      selectedCols.includes('kategori') &&
      projected.length === SQL_TABLE_ROWS.length
    return {
      passed: ok,
      stdout: [`${projected.length} baris dikembalikan.`],
      sqlTable,
      summary: ok ? 'Lulus! Query menampilkan nama dan kategori seluruh kursus.' : 'Kolom atau jumlah baris belum sesuai.',
      detail: ok
        ? 'Keenam baris tabel kursus berhasil ditampilkan.'
        : 'Pastikan kamu memilih kolom nama dan kategori tanpa memotong baris.',
    }
  }

  if (challengeId === 'sql-2') {
    const ok =
      selectedCols.includes('nama') &&
      selectedCols.includes('xp') &&
      projected.length === 2 &&
      projected.every((r) => r.nama === 'JavaScript Interaktif' || r.nama === 'HTML & CSS Layout')
    return {
      passed: ok,
      stdout: [`${projected.length} baris dikembalikan.`],
      sqlTable,
      summary: ok ? 'Lulus! Filter WHERE kategori Web bekerja akurat.' : 'Hasil filter WHERE belum sesuai.',
      detail: ok
        ? 'Hanya 2 kursus berkategori Web yang tampil beserta nilai XP-nya.'
        : "Gunakan WHERE kategori = 'Web' dan pilih kolom nama, xp.",
    }
  }

  if (challengeId === 'sql-3') {
    const ok =
      selectedCols.includes('nama') &&
      selectedCols.includes('xp') &&
      projected.length === 2 &&
      projected[0].xp === 480 &&
      projected[1].xp === 465
    return {
      passed: ok,
      stdout: [`${projected.length} baris dikembalikan.`],
      sqlTable,
      summary: ok ? 'Lulus! Dua kursus dengan XP tertinggi berhasil diurutkan.' : 'Urutan atau batas baris belum sesuai.',
      detail: ok
        ? 'Baris pertama JavaScript Interaktif (480 XP) diikuti SQL Query Dasar (465 XP).'
        : 'Urutkan memakai ORDER BY xp DESC dan batasi dengan LIMIT 2.',
    }
  }

  if (challengeId === 'sql-4') {
    const ok =
      selectedCols.includes('nama') &&
      selectedCols.includes('xp') &&
      projected.length === 3 &&
      projected.every((r) => Number(r.xp) >= 450)
    return {
      passed: ok,
      stdout: [`${projected.length} baris dikembalikan.`],
      sqlTable,
      summary: ok ? 'Lulus! Filter numerik xp >= 450 tepat.' : 'Filter angka xp >= 450 belum sesuai.',
      detail: ok
        ? 'Ketiga kursus dengan XP minimal 450 (480, 465, 450) berhasil disaring.'
        : 'Gunakan SELECT nama, xp FROM kursus WHERE xp >= 450;.',
    }
  }

  return {
    passed: false,
    stdout: [`${projected.length} baris dikembalikan.`],
    sqlTable,
    summary: 'Hasil belum memenuhi kriteria misi.',
    detail: 'Untuk misi agregasi, gunakan SELECT COUNT(*) FROM kursus;.',
  }
}

function filterSqlRows(
  rows: Array<Record<string, string | number>>,
  col: string,
  op: string,
  rawVal: string,
): Array<Record<string, string | number>> {
  const num = Number(rawVal)
  return rows.filter((row) => {
    const val = row[col]
    if (typeof val === 'number' && !Number.isNaN(num)) {
      if (op === '=') return val === num
      if (op === '>=') return val >= num
      if (op === '<=') return val <= num
      if (op === '>') return val > num
      if (op === '<') return val < num
    }
    return op === '=' && String(val).toLowerCase() === rawVal.toLowerCase()
  })
}

function extractBraceBlock(source: string, openBraceIndex: number): { body: string; endIndex: number } {
  let depth = 0
  let start = openBraceIndex
  for (let i = openBraceIndex; i < source.length; i++) {
    if (source[i] === '{') {
      if (depth === 0) start = i + 1
      depth++
    } else if (source[i] === '}') {
      depth--
      if (depth === 0) {
        return { body: source.slice(start, i), endIndex: i }
      }
    }
  }
  throw new Error('Kurung kurawal { } tidak tertutup dengan seimbang.')
}

function executeCStyleBlock(
  body: string,
  env: Record<string, unknown>,
  stdout: string[],
  lang: 'cpp' | 'go',
): { returned?: unknown } {
  const stripped = body.replace(/\/\/[^\n]*/g, '')
  let idx = 0

  while (idx < stripped.length) {
    while (idx < stripped.length && /[\s;]/.test(stripped[idx])) idx++
    if (idx >= stripped.length) break

    const rest = stripped.slice(idx)

    // for loop (C++ or Go)
    const forMatch =
      lang === 'cpp'
        ? /^for\s*\(\s*(?:int\s+)?([a-zA-Z_]\w*)\s*=\s*([^;]+);([^;]+);([^)]+)\)\s*\{/.exec(rest)
        : /^for\s+([a-zA-Z_]\w*)\s*:=\s*([^;]+);([^;]+);([^{]+)\{/.exec(rest)
    if (forMatch) {
      const [full, varName, initExpr, condExpr, stepExpr] = forMatch
      const braceIdx = idx + full.length - 1
      const { body: loopBody, endIndex } = extractBraceBlock(stripped, braceIdx)
      env[varName] = Number(evalSafeExpr(initExpr, env))
      let guard = 0
      while (Boolean(evalSafeExpr(condExpr, env))) {
        if (++guard > 200) throw new Error('Perulangan melebihi batas aman 200 iterasi.')
        const res = executeCStyleBlock(loopBody, env, stdout, lang)
        if ('returned' in res) return res
        const trimmedStep = stepExpr.trim()
        if (trimmedStep === `${varName}++`) {
          env[varName] = Number(env[varName]) + 1
        } else if (trimmedStep === `${varName}--`) {
          env[varName] = Number(env[varName]) - 1
        } else {
          const stepAssign = /^([a-zA-Z_]\w*)\s*=\s*(.+)$/.exec(trimmedStep)
          if (stepAssign) env[stepAssign[1]] = evalSafeExpr(stepAssign[2], env)
        }
      }
      idx = endIndex + 1
      continue
    }

    // if / else (C++ or Go)
    const ifMatch =
      lang === 'cpp'
        ? /^if\s*\(([^)]+)\)\s*\{/.exec(rest)
        : /^if\s+([^{]+)\{/.exec(rest)
    if (ifMatch) {
      const [full, condExpr] = ifMatch
      const braceIdx = idx + full.length - 1
      const { body: ifBody, endIndex } = extractBraceBlock(stripped, braceIdx)
      let nextIdx = endIndex + 1
      let elseBody: string | null = null
      const afterIf = stripped.slice(nextIdx)
      const elseMatch = /^\s*else\s*\{/.exec(afterIf)
      if (elseMatch) {
        const elseBrace = nextIdx + elseMatch[0].length - 1
        const parsedElse = extractBraceBlock(stripped, elseBrace)
        elseBody = parsedElse.body
        nextIdx = parsedElse.endIndex + 1
      }
      const cond = Boolean(evalSafeExpr(condExpr, env))
      const chosen = cond ? ifBody : elseBody
      if (chosen !== null) {
        const res = executeCStyleBlock(chosen, env, stdout, lang)
        if ('returned' in res) return res
      }
      idx = nextIdx
      continue
    }

    // Single statement up to newline (Go) or semicolon (C++)
    const endPos =
      lang === 'cpp'
        ? stripped.indexOf(';', idx)
        : (() => {
            const nl = stripped.indexOf('\n', idx)
            return nl === -1 ? stripped.length : nl
          })()

    if (endPos === -1) {
      throw new Error('Pernyataan C++ harus diakhiri titik koma (;).')
    }

    const stmt = stripped.slice(idx, endPos).trim()
    idx = endPos + 1
    if (!stmt) continue

    const retMatch = /^return(?:\s+(.+))?$/.exec(stmt)
    if (retMatch) {
      return { returned: retMatch[1] ? evalSafeExpr(retMatch[1], env) : undefined }
    }

    if (lang === 'cpp') {
      const coutMatch = /^(?:std::)?cout\s*<<\s*(.+)$/.exec(stmt)
      if (coutMatch) {
        const parts = coutMatch[1]
          .split('<<')
          .map((p) => p.trim())
          .filter((p) => p && p !== 'std::endl' && p !== 'endl')
        const rendered = parts.map((p) => String(evalSafeExpr(p, env))).join('')
        stdout.push(rendered)
        continue
      }

      const declMatch = /^(?:int|double|float|std::string|string|auto)\s+([a-zA-Z_]\w*)\s*=\s*(.+)$/.exec(stmt)
      if (declMatch) {
        env[declMatch[1]] = evalSafeExpr(declMatch[2], env)
        continue
      }

      const assignMatch = /^([a-zA-Z_]\w*)\s*=\s*(.+)$/.exec(stmt)
      if (assignMatch) {
        env[assignMatch[1]] = evalSafeExpr(assignMatch[2], env)
        continue
      }

      throw new Error(`Sintaks C++ tidak dikenali: "${stmt}"`)
    } else {
      const printMatch = /^fmt\.Println\((.*)\)$/.exec(stmt)
      if (printMatch) {
        const val = printMatch[1].trim() === '' ? '' : evalSafeExpr(printMatch[1], env)
        stdout.push(String(val))
        continue
      }

      const shortDecl = /^([a-zA-Z_]\w*)\s*:=\s*(.+)$/.exec(stmt)
      if (shortDecl) {
        env[shortDecl[1]] = evalSafeExpr(shortDecl[2], env)
        continue
      }

      const varDecl = /^var\s+([a-zA-Z_]\w*)(?:\s+[a-zA-Z_]\w*)?\s*=\s*(.+)$/.exec(stmt)
      if (varDecl) {
        env[varDecl[1]] = evalSafeExpr(varDecl[2], env)
        continue
      }

      const assignMatch = /^([a-zA-Z_]\w*)\s*=\s*(.+)$/.exec(stmt)
      if (assignMatch) {
        env[assignMatch[1]] = evalSafeExpr(assignMatch[2], env)
        continue
      }

      throw new Error(`Sintaks Go tidak dikenali: "${stmt}"`)
    }
  }

  return {}
}

function runCppChallenge(code: string, challengeId: string): RunResult {
  try {
    const env: Record<string, unknown> = {}
    const stdout: string[] = []

    // Parse helper functions before main()
    const fnRegex = /(?:int|double)\s+([a-zA-Z_]\w*)\s*\(([^)]*)\)\s*\{/g
    let mainBody = ''
    let match: RegExpExecArray | null
    while ((match = fnRegex.exec(code)) !== null) {
      const fnName = match[1]
      const rawParams = match[2].trim()
      const braceIdx = match.index + match[0].length - 1
      const { body, endIndex } = extractBraceBlock(code, braceIdx)
      fnRegex.lastIndex = endIndex + 1

      if (fnName === 'main') {
        mainBody = body
      } else {
        const params = rawParams
          ? rawParams.split(',').map((p) => p.trim().split(/\s+/).pop() ?? '')
          : []
        env[fnName] = (...args: unknown[]) => {
          const localEnv: Record<string, unknown> = { ...env }
          params.forEach((p, i) => {
            localEnv[p] = args[i]
          })
          const res = executeCStyleBlock(body, localEnv, stdout, 'cpp')
          return res.returned
        }
      }
    }

    if (!mainBody) {
      throw new Error('Fungsi int main() tidak ditemukan.')
    }

    executeCStyleBlock(mainBody, env, stdout, 'cpp')

    if (challengeId === 'cpp-1') {
      const ok = stdout.some((line) => line.trim() === 'Halo, C++!')
      return {
        passed: ok,
        stdout,
        summary: ok ? 'Lulus! Output std::cout tepat.' : 'Output C++ belum sesuai.',
        detail: ok
          ? 'Program mencetak "Halo, C++!" ke output standar.'
          : 'Ubah isi std::cout agar mencetak tepat "Halo, C++!".',
      }
    }
    if (challengeId === 'cpp-2') {
      const ok = env.total === 65 && stdout.some((line) => line.trim() === '65')
      return {
        passed: ok,
        stdout,
        summary: ok ? 'Lulus! Penjumlahan integer menghasilkan 65.' : 'Nilai total belum tepat.',
        detail: ok
          ? 'Variabel int total bernilai 65 dan tercetak ke konsol.'
          : 'Set int total = a + b; lalu cetak total.',
      }
    }
    if (challengeId === 'cpp-3') {
      const hasIfElse = /\bif\s*\(/.test(code) && /\belse\b/.test(code)
      const ok = hasIfElse && stdout.some((line) => line.trim() === 'Masih Bermain')
      return {
        passed: ok,
        stdout,
        summary: ok ? 'Lulus! Percabangan if/else C++ berjalan benar.' : 'Struktur if/else belum sesuai.',
        detail: ok
          ? 'Kondisi nyawa > 0 mencetak "Masih Bermain" dan blok else tersedia.'
          : 'Tulis if (nyawa > 0) untuk "Masih Bermain" dan else untuk "Selesai".',
      }
    }
    if (challengeId === 'cpp-4') {
      const usesFor = /\bfor\s*\(/.test(code)
      const ok = usesFor && stdout.join(',') === '1,2,3'
      return {
        passed: ok,
        stdout,
        summary: ok ? 'Lulus! For loop C++ mencetak 1, 2, 3.' : 'Hasil perulangan belum tepat.',
        detail: ok
          ? 'Loop for (int i = 1; i <= 3; i++) mencetak tiga baris dengan benar.'
          : 'Gunakan for (int i = 1; i <= 3; i++) untuk mencetak i.',
      }
    }
    if (challengeId === 'cpp-5') {
      const fn = env.luas as ((s: number) => number) | undefined
      const ok = typeof fn === 'function' && fn(6) === 36 && fn(4) === 16 && stdout.some((l) => l.trim() === '36')
      return {
        passed: ok,
        stdout,
        summary: ok ? 'Lulus! Fungsi luas(int sisi) lolos uji.' : 'Hasil fungsi luas belum tepat.',
        detail: ok
          ? 'luas(6) = 36 dan luas(4) = 16.'
          : 'Pastikan fungsi luas mengembalikan sisi * sisi dan main() mencetak luas(6).',
      }
    }
    return {
      passed: false,
      stdout,
      summary: 'Misi C++ tidak dikenali.',
      detail: 'Pilih misi C++ dari daftar.',
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Error saat mengeksekusi kode C++.'
    return {
      passed: false,
      stdout: [],
      summary: 'Kode C++ menghasilkan error.',
      detail: message,
      error: message,
    }
  }
}

function runGoChallenge(code: string, challengeId: string): RunResult {
  try {
    const env: Record<string, unknown> = {}
    const stdout: string[] = []

    const fnRegex = /func\s+([a-zA-Z_]\w*)\s*\(([^)]*)\)\s*(?:[a-zA-Z_]\w*\s*)?\{/g
    let mainBody = ''
    let match: RegExpExecArray | null
    while ((match = fnRegex.exec(code)) !== null) {
      const fnName = match[1]
      const rawParams = match[2].trim()
      const braceIdx = match.index + match[0].length - 1
      const { body, endIndex } = extractBraceBlock(code, braceIdx)
      fnRegex.lastIndex = endIndex + 1

      if (fnName === 'main') {
        mainBody = body
      } else {
        const params = rawParams
          ? rawParams.split(',').map((p) => p.trim().split(/\s+/)[0] ?? '')
          : []
        env[fnName] = (...args: unknown[]) => {
          const localEnv: Record<string, unknown> = { ...env }
          params.forEach((p, i) => {
            localEnv[p] = args[i]
          })
          const res = executeCStyleBlock(body, localEnv, stdout, 'go')
          return res.returned
        }
      }
    }

    if (!mainBody) {
      throw new Error('Fungsi func main() tidak ditemukan.')
    }

    executeCStyleBlock(mainBody, env, stdout, 'go')

    if (challengeId === 'go-1') {
      const ok = stdout.some((line) => line.trim() === 'Mulai belajar Go')
      return {
        passed: ok,
        stdout,
        summary: ok ? 'Lulus! fmt.Println mencetak pesan dengan benar.' : 'Output Go belum sesuai.',
        detail: ok
          ? 'Program mencetak "Mulai belajar Go".'
          : 'Isi fmt.Println("Mulai belajar Go") di dalam func main().',
      }
    }
    if (challengeId === 'go-2') {
      const ok = env.total === 100 && stdout.some((line) => line.trim() === '100')
      return {
        passed: ok,
        stdout,
        summary: ok ? 'Lulus! Operator := dan penjumlahan menghasilkan 100.' : 'Nilai total belum tepat.',
        detail: ok
          ? 'total := skor + bonus bernilai 100 dan dicetak ke konsol.'
          : 'Ubah total := 0 menjadi total := skor + bonus.',
      }
    }
    if (challengeId === 'go-3') {
      const hasIfElse = /\bif\b/.test(code) && /\belse\b/.test(code)
      const ok = hasIfElse && stdout.some((line) => line.trim() === 'Server Aktif')
      return {
        passed: ok,
        stdout,
        summary: ok ? 'Lulus! Percabangan if/else Go berjalan tepat.' : 'Struktur if/else belum lengkap.',
        detail: ok
          ? 'status == 200 mencetak "Server Aktif" dengan cabang else tersedia.'
          : 'Tulis if status == 200 { fmt.Println("Server Aktif") } else { fmt.Println("Gangguan") }.',
      }
    }
    if (challengeId === 'go-4') {
      const usesFor = /\bfor\b/.test(code)
      const ok = usesFor && stdout.join(',') === '1,2,3,4'
      return {
        passed: ok,
        stdout,
        summary: ok ? 'Lulus! Loop Go mencetak angka 1 sampai 4.' : 'Hasil perulangan belum tepat.',
        detail: ok
          ? 'for i := 1; i <= 4; i++ menghasilkan 1, 2, 3, 4.'
          : 'Gunakan for i := 1; i <= 4; i++ { fmt.Println(i) }.',
      }
    }
    if (challengeId === 'go-5') {
      const fn = env.tambahXP as ((a: number, b: number) => number) | undefined
      const ok = typeof fn === 'function' && fn(75, 50) === 125 && fn(10, 20) === 30 && stdout.some((l) => l.trim() === '125')
      return {
        passed: ok,
        stdout,
        summary: ok ? 'Lulus! Fungsi tambahXP(a, b) lolos uji.' : 'Hasil fungsi tambahXP belum tepat.',
        detail: ok
          ? 'tambahXP(75, 50) = 125 dan tambahXP(10, 20) = 30.'
          : 'Pastikan tambahXP mengembalikan a + b dan main() mencetak tambahXP(75, 50).',
      }
    }
    return {
      passed: false,
      stdout,
      summary: 'Misi Go tidak dikenali.',
      detail: 'Pilih misi Go dari daftar.',
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Error saat mengeksekusi kode Go.'
    return {
      passed: false,
      stdout: [],
      summary: 'Kode Go menghasilkan error.',
      detail: message,
      error: message,
    }
  }
}

export function runChallengeCode(trackId: TrackId, challengeId: string, code: string): RunResult {
  switch (trackId) {
    case 'python':
      return runPythonChallenge(code, challengeId)
    case 'javascript':
      return runJavaScriptChallenge(code, challengeId)
    case 'htmlcss':
      return runHtmlCssChallenge(code, challengeId)
    case 'sql':
      return runSqlChallenge(code, challengeId)
    case 'cpp':
      return runCppChallenge(code, challengeId)
    case 'go':
      return runGoChallenge(code, challengeId)
  }
}
