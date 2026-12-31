export type TrackId = 'python' | 'javascript' | 'htmlcss' | 'sql' | 'cpp' | 'go'

export type TrackCategory = 'Pemula' | 'Web' | 'Data' | 'Sistem' | 'Backend'

export interface Challenge {
  id: string
  trackId: TrackId
  order: number
  chapter: string
  title: string
  xp: number
  summary: string
  conceptTitle: string
  conceptBody: string
  conceptSnippet: string
  instructions: string
  goalText: string
  hint: string
  starterCode: string
  solutionCode: string
}

export interface Track {
  id: TrackId
  name: string
  shortLabel: string
  category: TrackCategory
  level: string
  tagline: string
  description: string
  latticeNote: string
}

export const TRACKS: Track[] = [
  {
    id: 'python',
    name: 'Python Dasar',
    shortLabel: 'Python',
    category: 'Pemula',
    level: 'Dasar',
    tagline: 'Variabel, percabangan, loop, dan fungsi pertama.',
    description:
      'Mulai logika pemrograman dari perintah print hingga menulis fungsi sendiri dengan sintaks yang ringkas.',
    latticeNote: 'Pola gelombang 3D merepresentasikan alur instruksi berurutan di Python.',
  },
  {
    id: 'javascript',
    name: 'JavaScript Interaktif',
    shortLabel: 'JavaScript',
    category: 'Web',
    level: 'Dasar ke Menengah',
    tagline: 'Fungsi, array filter/map, dan objek untuk aplikasi web.',
    description:
      'Latih manipulasi data dan fungsi langsung di engine JavaScript browser dengan pengujian otomatis.',
    latticeNote: 'Pola heliks 3D merepresentasikan siklus event dan fungsi di JavaScript.',
  },
  {
    id: 'htmlcss',
    name: 'HTML & CSS Layout',
    shortLabel: 'HTML & CSS',
    category: 'Web',
    level: 'Dasar',
    tagline: 'Struktur semantik, Flexbox, CSS Grid, dan interaksi hover.',
    description:
      'Setiap baris markup dan CSS langsung dirender pada pratinjau visual dan diperiksa strukturnya.',
    latticeNote: 'Pola matriks 3D merepresentasikan kotak tata letak Flexbox dan CSS Grid.',
  },
  {
    id: 'sql',
    name: 'SQL Query Dasar',
    shortLabel: 'SQL',
    category: 'Data',
    level: 'Dasar',
    tagline: 'SELECT, WHERE, perbandingan angka, urutan, dan agregasi.',
    description:
      'Jalankan query nyata pada tabel kursus di memori browser dan lihat hasil baris tabel secara langsung.',
    latticeNote: 'Pola lapisan bertingkat 3D merepresentasikan baris dan kolom tabel SQL.',
  },
  {
    id: 'cpp',
    name: 'C++ Dasar',
    shortLabel: 'C++',
    category: 'Sistem',
    level: 'Menengah',
    tagline: 'Output cout, tipe data, percabangan, loop for, dan fungsi.',
    description:
      'Kenali fondasi bahasa pemrograman bertipe statis yang cepat untuk gim, sistem, dan algoritma.',
    latticeNote: 'Pola blok memori 3D merepresentasikan alokasi tipe data statis di C++.',
  },
  {
    id: 'go',
    name: 'Go Dasar',
    shortLabel: 'Go',
    category: 'Backend',
    level: 'Menengah',
    tagline: 'Deklarasi singkat :=, fmt.Println, loop, dan fungsi backend.',
    description:
      'Pelajari gaya penulisan Go yang tegas dan sederhana untuk membangun layanan backend dan CLI.',
    latticeNote: 'Pola kanal paralel 3D merepresentasikan alur pipeline sederhana di Go.',
  },
]

export const CHALLENGES: Challenge[] = [
  // Python (5 missions)
  {
    id: 'py-1',
    trackId: 'python',
    order: 1,
    chapter: 'Bab 1: Output & Variabel',
    title: 'Cetak Sapaan Pertama',
    xp: 50,
    summary: 'Simpan teks dalam variabel dan tampilkan ke konsol memakai print().',
    conceptTitle: 'Variabel dan print()',
    conceptBody:
      'Di Python, kamu cukup menulis nama variabel diikuti tanda = tanpa kata kunci tambahan. Teks dapat digabung memakai operator +.',
    conceptSnippet: 'kota = "Bandung"\nprint("Salam dari " + kota)',
    instructions:
      'Isi variabel nama dengan teks non-kosong, lalu cetak kalimat "Halo, <nama>" menggunakan print().',
    goalText: 'Output konsol menampilkan teks "Halo, " diikuti isi variabel nama.',
    hint: 'Contoh: nama = "Nadia" lalu print("Halo, " + nama)',
    starterCode: 'nama = ""\nprint("Halo, " + nama)\n',
    solutionCode: 'nama = "Nadia"\nprint("Halo, " + nama)\n',
  },
  {
    id: 'py-2',
    trackId: 'python',
    order: 2,
    chapter: 'Bab 2: Aritmetika',
    title: 'Hitung Total Poin',
    xp: 75,
    summary: 'Jumlahkan dua variabel angka dan tampilkan hasilnya.',
    conceptTitle: 'Operator Aritmetika',
    conceptBody:
      'Python mendukung operator +, -, *, dan / langsung pada variabel angka dan menyimpan hasilnya ke variabel baru.',
    conceptSnippet: 'poin = 40\nbonus = 15\ntotal = poin + bonus',
    instructions:
      'Diketahui skor_awal = 120 dan bonus = 35. Ubah baris total agar menjumlahkan keduanya lalu cetak dengan print(total).',
    goalText: 'Output konsol menghasilkan angka 155.',
    hint: 'Tulis total = skor_awal + bonus lalu print(total).',
    starterCode: 'skor_awal = 120\nbonus = 35\ntotal = 0\nprint(total)\n',
    solutionCode: 'skor_awal = 120\nbonus = 35\ntotal = skor_awal + bonus\nprint(total)\n',
  },
  {
    id: 'py-3',
    trackId: 'python',
    order: 3,
    chapter: 'Bab 3: Alur Kontrol',
    title: 'Gerbang Naik Level',
    xp: 100,
    summary: 'Gunakan percabangan if dan else untuk mengecek syarat XP.',
    conceptTitle: 'Percabangan if / else',
    conceptBody:
      'Blok kode di bawah if dan else ditulis dengan indentasi spasi. Gunakan operator perbandingan seperti >= untuk memeriksa batas.',
    conceptSnippet: 'nilai = 90\nif nilai >= 75:\n  print("Lulus")\nelse:\n  print("Ulangi")',
    instructions:
      'Dengan xp = 180, tulis kondisi if xp >= 150: untuk mencetak "Naik Level", dan blok else: untuk mencetak "Terus Berlatih".',
    goalText: 'Dengan xp = 180, output konsol harus persis "Naik Level".',
    hint: 'Pastikan baris print di dalam if dan else diberi indentasi 2 spasi.',
    starterCode: 'xp = 180\n# Tulis percabangan if/else di bawah ini\nprint("Belum diperiksa")\n',
    solutionCode: 'xp = 180\nif xp >= 150:\n  print("Naik Level")\nelse:\n  print("Terus Berlatih")\n',
  },
  {
    id: 'py-4',
    trackId: 'python',
    order: 4,
    chapter: 'Bab 4: Perulangan',
    title: 'Hitung Total dengan For Loop',
    xp: 100,
    summary: 'Ulangi perintah dengan for i in range() untuk mencetak urutan angka.',
    conceptTitle: 'Perulangan for dan range()',
    conceptBody:
      'range(1, 5) menghasilkan urutan 1, 2, 3, 4 (batas akhir tidak ikut). Cocok untuk menjalankan langkah berulang secara ringkas.',
    conceptSnippet: 'for i in range(1, 4):\n  print(i)',
    instructions:
      'Gunakan for i in range(1, 5): untuk mencetak angka 1, 2, 3, dan 4 masing-masing di baris terpisah.',
    goalText: 'Output konsol mencetak 4 baris berturut-turut: 1, 2, 3, 4.',
    hint: 'Tulis for i in range(1, 5): lalu di baris bawah (dengan 2 spasi) tulis print(i).',
    starterCode: '# Cetak angka 1 sampai 4 memakai for loop\nprint(0)\n',
    solutionCode: 'for i in range(1, 5):\n  print(i)\n',
  },
  {
    id: 'py-5',
    trackId: 'python',
    order: 5,
    chapter: 'Bab 5: Fungsi',
    title: 'Fungsi Bonus Kombo',
    xp: 125,
    summary: 'Buat fungsi def untuk menghitung skor dikali dua.',
    conceptTitle: 'Mendefinisikan Fungsi dengan def',
    conceptBody:
      'Fungsi membungkus logika agar bisa dipakai berulang. Kata kunci return mengembalikan nilai keluar dari fungsi.',
    conceptSnippet: 'def kali_tiga(angka):\n  return angka * 3\nprint(kali_tiga(5))',
    instructions:
      'Definisikan fungsi def gandakan(poin): yang mengembalikan poin * 2, lalu cetak hasil pemanggilan gandakan(45).',
    goalText: 'Output konsol mencetak 90 dari hasil pemanggilan fungsi gandakan(45).',
    hint: 'Tulis def gandakan(poin): lalu return poin * 2, kemudian print(gandakan(45)).',
    starterCode: 'def gandakan(poin):\n  return 0\n\nprint(gandakan(45))\n',
    solutionCode: 'def gandakan(poin):\n  return poin * 2\n\nprint(gandakan(45))\n',
  },

  // JavaScript (5 missions)
  {
    id: 'js-1',
    trackId: 'javascript',
    order: 1,
    chapter: 'Bab 1: Dasar & Template Literal',
    title: 'Cetak Status Misi',
    xp: 50,
    summary: 'Gunakan const dan console.log untuk mencetak teks terformat.',
    conceptTitle: 'Template Literal dengan Backtick',
    conceptBody:
      'Selain tanda kutip biasa, JavaScript mendukung backtick (`) agar kamu bisa menyisipkan variabel langsung lewat ${...}.',
    conceptSnippet: 'const topik = "DOM";\nconsole.log(`Modul ${topik}`);',
    instructions:
      'Dengan const bahasa = "JavaScript", cetak teks "Belajar JavaScript" memakai console.log().',
    goalText: 'Konsol menampilkan tepat teks "Belajar JavaScript".',
    hint: 'Gunakan console.log(`Belajar ${bahasa}`);',
    starterCode: 'const bahasa = "JavaScript";\n// Cetak "Belajar JavaScript" di bawah ini\n',
    solutionCode: 'const bahasa = "JavaScript";\nconsole.log(`Belajar ${bahasa}`);\n',
  },
  {
    id: 'js-2',
    trackId: 'javascript',
    order: 2,
    chapter: 'Bab 2: Fungsi',
    title: 'Fungsi Pengganda Skor',
    xp: 75,
    summary: 'Lengkapi fungsi hitungSkor agar mengembalikan perkalian dua parameter.',
    conceptTitle: 'Parameter dan Nilai Kembali',
    conceptBody:
      'Fungsi JavaScript dapat menerima beberapa parameter dan mengembalikan hasil perhitungan memakai return.',
    conceptSnippet: 'function luas(p, l) {\n  return p * l;\n}',
    instructions:
      'Lengkapi fungsi hitungSkor(poin, pengali) agar mengembalikan poin * pengali. Penguji memanggil hitungSkor(25, 3) dan hitungSkor(10, 4).',
    goalText: 'hitungSkor(25, 3) mengembalikan 75 dan hitungSkor(10, 4) mengembalikan 40.',
    hint: 'Ganti return 0; menjadi return poin * pengali;',
    starterCode: 'function hitungSkor(poin, pengali) {\n  return 0;\n}\n\nconsole.log(hitungSkor(25, 3));\n',
    solutionCode: 'function hitungSkor(poin, pengali) {\n  return poin * pengali;\n}\n\nconsole.log(hitungSkor(25, 3));\n',
  },
  {
    id: 'js-3',
    trackId: 'javascript',
    order: 3,
    chapter: 'Bab 3: Array Filter',
    title: 'Saring Nilai Lulus',
    xp: 100,
    summary: 'Pakai Array.filter untuk mengambil angka >= 80.',
    conceptTitle: 'Menyaring Data dengan filter()',
    conceptBody:
      'Method .filter() membuat array baru berisi elemen yang membuat fungsi pengecekan bernilai true.',
    conceptSnippet: 'const besar = [2, 8, 12].filter((x) => x > 5);',
    instructions:
      'Dari nilai = [65, 82, 91, 74, 88], buat lulus berisi angka >= 80 dengan .filter(), lalu cetak lulus.length.',
    goalText: 'Output konsol mencetak 3 karena ada tiga nilai >= 80.',
    hint: 'const lulus = nilai.filter((n) => n >= 80);',
    starterCode: 'const nilai = [65, 82, 91, 74, 88];\nconst lulus = [];\nconsole.log(lulus.length);\n',
    solutionCode: 'const nilai = [65, 82, 91, 74, 88];\nconst lulus = nilai.filter((n) => n >= 80);\nconsole.log(lulus.length);\n',
  },
  {
    id: 'js-4',
    trackId: 'javascript',
    order: 4,
    chapter: 'Bab 4: Array Map',
    title: 'Gandakan Daftar XP dengan Map',
    xp: 100,
    summary: 'Transformasi setiap elemen array memakai Array.map().',
    conceptTitle: 'Mengubah Setiap Elemen dengan map()',
    conceptBody:
      'Method .map() mengembalikan array baru dengan panjang sama, di mana tiap elemen sudah diproses oleh fungsi callback.',
    conceptSnippet: 'const naik = [10, 20].map((n) => n + 5);',
    instructions:
      'Dari daftar dasar = [10, 20, 30], gunakan .map() untuk membuat array baru ganda yang mengalikan tiap angka dengan 2, lalu cetak ganda.join(",").',
    goalText: 'Output konsol mencetak "20,40,60" menggunakan .map().',
    hint: 'const ganda = dasar.map((n) => n * 2); console.log(ganda.join(","));',
    starterCode: 'const dasar = [10, 20, 30];\nconst ganda = dasar;\nconsole.log(ganda.join(","));\n',
    solutionCode: 'const dasar = [10, 20, 30];\nconst ganda = dasar.map((n) => n * 2);\nconsole.log(ganda.join(","));\n',
  },
  {
    id: 'js-5',
    trackId: 'javascript',
    order: 5,
    chapter: 'Bab 5: Objek',
    title: 'Susun Objek Profil Pemain',
    xp: 125,
    summary: 'Buat objek dengan properti nama dan level lalu tampilkan ringkasannya.',
    conceptTitle: 'Objek Key-Value di JavaScript',
    conceptBody:
      'Objek mengelompokkan data terkait dalam pasangan properti dan nilai, lalu diakses lewat tanda titik seperti pemain.level.',
    conceptSnippet: 'const kartu = { judul: "JS", bab: 5 };\nconsole.log(kartu.judul);',
    instructions:
      'Buat objek pemain dengan properti nama: "Bima" dan level: 4, lalu cetak `${pemain.nama} - Lv.${pemain.level}` memakai console.log().',
    goalText: 'Output konsol mencetak tepat "Bima - Lv.4".',
    hint: 'const pemain = { nama: "Bima", level: 4 }; console.log(`${pemain.nama} - Lv.${pemain.level}`);',
    starterCode: 'const pemain = {\n  nama: "",\n  level: 0,\n};\nconsole.log(`${pemain.nama} - Lv.${pemain.level}`);\n',
    solutionCode: 'const pemain = {\n  nama: "Bima",\n  level: 4,\n};\nconsole.log(`${pemain.nama} - Lv.${pemain.level}`);\n',
  },

  // HTML & CSS (5 missions)
  {
    id: 'hc-1',
    trackId: 'htmlcss',
    order: 1,
    chapter: 'Bab 1: HTML Semantik',
    title: 'Kartu Profil Semantik',
    xp: 50,
    summary: 'Susun elemen article, h2, dan p agar konten terstruktur rapi.',
    conceptTitle: 'Elemen Semantik HTML',
    conceptBody:
      'Elemen seperti <article>, <h2>, dan <p> menjelaskan peran konten kepada browser serta pembaca layar, bukan sekadar wadah generik.',
    conceptSnippet: '<article>\n  <h2>Judul</h2>\n  <p>Ringkasan isi.</p>\n</article>',
    instructions:
      'Di dalam <article class="kartu">, tambahkan heading <h2> berisi judul proyekmu dan paragraf <p> berisi deskripsi singkat.',
    goalText: 'Pratinjau memuat <article class="kartu"> dengan <h2> dan <p> yang tidak kosong.',
    hint: 'Tambahkan <h2>Catatan Belajar</h2> dan <p>Latihan HTML semantik.</p>.',
    starterCode:
      '<style>\n  .kartu { font-family: sans-serif; padding: 16px; border: 1px solid #d4d4d8; border-radius: 8px; }\n</style>\n<article class="kartu">\n  <!-- Tambahkan h2 dan p di sini -->\n</article>\n',
    solutionCode:
      '<style>\n  .kartu { font-family: sans-serif; padding: 16px; border: 1px solid #d4d4d8; border-radius: 8px; }\n</style>\n<article class="kartu">\n  <h2>Catatan Belajar</h2>\n  <p>Menyusun struktur halaman web menggunakan elemen semantik.</p>\n</article>\n',
  },
  {
    id: 'hc-2',
    trackId: 'htmlcss',
    order: 2,
    chapter: 'Bab 2: Box Model & Warna',
    title: 'Beri Gaya Tombol Aksi',
    xp: 75,
    summary: 'Atur background, color, dan padding tombol memakai CSS.',
    conceptTitle: 'Padding dan Kontras Tombol',
    conceptBody:
      'Padding memberi ruang di dalam tombol agar nyaman ditekan, sedangkan pasangan background gelap dan teks terang menjaga keterbacaan.',
    conceptSnippet: '.btn {\n  background: #4f46e5;\n  color: #fafafa;\n  padding: 10px 16px;\n}',
    instructions:
      'Lengkapi aturan CSS .tombol-aksi agar memiliki background: #4f46e5;, color: #fafafa;, dan padding: 10px 16px;.',
    goalText: 'Selektor .tombol-aksi memiliki properti background #4f46e5, color terang, dan padding.',
    hint: 'Tambahkan ketiga properti CSS tersebut di dalam kurung kurawal .tombol-aksi.',
    starterCode:
      '<style>\n  .tombol-aksi {\n    border: 0;\n    border-radius: 6px;\n    font-family: sans-serif;\n  }\n</style>\n<button class="tombol-aksi" type="button">Kirim Jawaban</button>\n',
    solutionCode:
      '<style>\n  .tombol-aksi {\n    background: #4f46e5;\n    color: #fafafa;\n    padding: 10px 16px;\n    border: 0;\n    border-radius: 6px;\n    font-family: sans-serif;\n  }\n</style>\n<button class="tombol-aksi" type="button">Kirim Jawaban</button>\n',
  },
  {
    id: 'hc-3',
    trackId: 'htmlcss',
    order: 3,
    chapter: 'Bab 3: Flexbox',
    title: 'Sejajarkan Kartu dengan Flexbox',
    xp: 100,
    summary: 'Gunakan display: flex dan gap untuk menata kotak dalam satu baris.',
    conceptTitle: 'Flexbox Satu Dimensi',
    conceptBody:
      'display: flex menyusun elemen anak secara horizontal, sedangkan properti gap mengatur jarak antar item tanpa margin manual.',
    conceptSnippet: '.baris {\n  display: flex;\n  gap: 12px;\n}',
    instructions:
      'Tambahkan display: flex; dan gap: 12px; pada selektor .baris-kartu agar ketiga kotak sejajar rapi.',
    goalText: 'Aturan .baris-kartu memuat display: flex dan properti gap.',
    hint: 'Sisipkan display: flex; dan gap: 12px; di dalam .baris-kartu.',
    starterCode:
      '<style>\n  .baris-kartu {\n    font-family: sans-serif;\n  }\n  .kotak { padding: 12px 16px; border: 1px solid #d4d4d8; border-radius: 6px; background: #f4f4f6; }\n</style>\n<div class="baris-kartu">\n  <div class="kotak">Bab 1</div>\n  <div class="kotak">Bab 2</div>\n  <div class="kotak">Bab 3</div>\n</div>\n',
    solutionCode:
      '<style>\n  .baris-kartu {\n    display: flex;\n    gap: 12px;\n    font-family: sans-serif;\n  }\n  .kotak { padding: 12px 16px; border: 1px solid #d4d4d8; border-radius: 6px; background: #f4f4f6; }\n</style>\n<div class="baris-kartu">\n  <div class="kotak">Bab 1</div>\n  <div class="kotak">Bab 2</div>\n  <div class="kotak">Bab 3</div>\n</div>\n',
  },
  {
    id: 'hc-4',
    trackId: 'htmlcss',
    order: 4,
    chapter: 'Bab 4: CSS Grid',
    title: 'Tata Letak 2 Kolom dengan Grid',
    xp: 100,
    summary: 'Atur grid dua kolom yang sejajar memakai grid-template-columns.',
    conceptTitle: 'CSS Grid Dua Kolom',
    conceptBody:
      'display: grid dan grid-template-columns: repeat(2, 1fr) membagi wadah menjadi dua kolom sama lebar secara konsisten.',
    conceptSnippet: '.galeri {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 12px;\n}',
    instructions:
      'Tambahkan display: grid;, grid-template-columns: repeat(2, 1fr);, dan gap: 12px; pada kelas .papan-grid.',
    goalText: 'Selektor .papan-grid memakai display: grid dan grid-template-columns dengan 2 kolom.',
    hint: 'Tulis display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px;',
    starterCode:
      '<style>\n  .papan-grid {\n    font-family: sans-serif;\n  }\n  .sel { padding: 12px; border: 1px solid #d4d4d8; border-radius: 6px; background: #fafafa; }\n</style>\n<div class="papan-grid">\n  <div class="sel">Modul A</div>\n  <div class="sel">Modul B</div>\n  <div class="sel">Modul C</div>\n  <div class="sel">Modul D</div>\n</div>\n',
    solutionCode:
      '<style>\n  .papan-grid {\n    display: grid;\n    grid-template-columns: repeat(2, 1fr);\n    gap: 12px;\n    font-family: sans-serif;\n  }\n  .sel { padding: 12px; border: 1px solid #d4d4d8; border-radius: 6px; background: #fafafa; }\n</style>\n<div class="papan-grid">\n  <div class="sel">Modul A</div>\n  <div class="sel">Modul B</div>\n  <div class="sel">Modul C</div>\n  <div class="sel">Modul D</div>\n</div>\n',
  },
  {
    id: 'hc-5',
    trackId: 'htmlcss',
    order: 5,
    chapter: 'Bab 5: Interaksi Hover',
    title: 'Kartu Interaktif dengan Hover',
    xp: 125,
    summary: 'Tambahkan pseudo-class :hover dan transition pada tautan kartu.',
    conceptTitle: 'Status :hover dan Transisi Halus',
    conceptBody:
      'Pseudo-class :hover memberi umpan balik visual ketika kursor melintas di atas kontrol, sementara transition memperhalus perubahannya.',
    conceptSnippet: '.tautan { transition: border-color 150ms ease; }\n.tautan:hover { border-color: #4f46e5; }',
    instructions:
      'Tambahkan aturan .kartu-link:hover yang mengubah border-color menjadi #4f46e5 dan tambahkan properti transition pada .kartu-link.',
    goalText: 'CSS memiliki transition pada .kartu-link serta aturan .kartu-link:hover dengan border-color.',
    hint: 'Tambahkan transition: border-color 150ms ease; lalu blok .kartu-link:hover { border-color: #4f46e5; }',
    starterCode:
      '<style>\n  .kartu-link {\n    display: inline-block;\n    padding: 12px 16px;\n    border: 1px solid #d4d4d8;\n    border-radius: 8px;\n    color: #0a0a0a;\n    text-decoration: none;\n    font-family: sans-serif;\n  }\n</style>\n<a class="kartu-link" href="#demo">Buka Dokumentasi CSS</a>\n',
    solutionCode:
      '<style>\n  .kartu-link {\n    display: inline-block;\n    padding: 12px 16px;\n    border: 1px solid #d4d4d8;\n    border-radius: 8px;\n    color: #0a0a0a;\n    text-decoration: none;\n    font-family: sans-serif;\n    transition: border-color 150ms ease;\n  }\n  .kartu-link:hover {\n    border-color: #4f46e5;\n  }\n</style>\n<a class="kartu-link" href="#demo">Buka Dokumentasi CSS</a>\n',
  },

  // SQL (5 missions)
  {
    id: 'sql-1',
    trackId: 'sql',
    order: 1,
    chapter: 'Bab 1: SELECT Dasar',
    title: 'Ambil Semua Data Kursus',
    xp: 50,
    summary: 'Pilih kolom nama dan kategori dari seluruh baris tabel kursus.',
    conceptTitle: 'Perintah SELECT dan FROM',
    conceptBody:
      'SELECT menentukan kolom mana yang ingin ditampilkan, sementara FROM menunjuk nama tabel sumber datanya.',
    conceptSnippet: 'SELECT nama, xp FROM kursus;',
    instructions:
      'Tulis query SQL untuk menampilkan kolom nama dan kategori dari seluruh baris pada tabel kursus.',
    goalText: 'Hasil tabel menampilkan 6 baris dengan kolom nama dan kategori.',
    hint: 'SELECT nama, kategori FROM kursus;',
    starterCode: 'SELECT nama FROM kursus;\n',
    solutionCode: 'SELECT nama, kategori FROM kursus;\n',
  },
  {
    id: 'sql-2',
    trackId: 'sql',
    order: 2,
    chapter: 'Bab 2: Filter Teks',
    title: 'Saring Kursus Kategori Web',
    xp: 75,
    summary: 'Pakai klausa WHERE untuk menyaring baris berdasarkan nilai teks.',
    conceptTitle: 'Menyaring Baris dengan WHERE',
    conceptBody:
      'Klausa WHERE menyaring baris yang memenuhi kondisi tertentu. Nilai teks ditulis di dalam tanda kutip tunggal.',
    conceptSnippet: "SELECT nama FROM kursus WHERE kategori = 'Data';",
    instructions:
      "Tampilkan kolom nama dan xp dari tabel kursus khusus untuk baris dengan kategori = 'Web'.",
    goalText: 'Hasil query mengembalikan 2 baris: JavaScript Interaktif dan HTML & CSS Layout.',
    hint: "SELECT nama, xp FROM kursus WHERE kategori = 'Web';",
    starterCode: 'SELECT nama, xp FROM kursus;\n',
    solutionCode: "SELECT nama, xp FROM kursus WHERE kategori = 'Web';\n",
  },
  {
    id: 'sql-3',
    trackId: 'sql',
    order: 3,
    chapter: 'Bab 3: Urut & Batasi',
    title: 'Dua Kursus dengan XP Tertinggi',
    xp: 100,
    summary: 'Gabungkan ORDER BY DESC dan LIMIT untuk mengambil 2 baris teratas.',
    conceptTitle: 'ORDER BY dan LIMIT',
    conceptBody:
      'ORDER BY kolom DESC mengurutkan dari nilai terbesar ke terkecil, lalu LIMIT membatasi jumlah baris yang dikembalikan.',
    conceptSnippet: 'SELECT nama, xp FROM kursus ORDER BY xp DESC LIMIT 3;',
    instructions:
      'Tampilkan kolom nama dan xp dari tabel kursus, urutkan berdasarkan xp secara DESC, dan batasi menjadi 2 baris.',
    goalText: 'Hasil menampilkan tepat 2 baris teratas dengan xp tertinggi.',
    hint: 'Tambahkan ORDER BY xp DESC LIMIT 2 di akhir query.',
    starterCode: 'SELECT nama, xp FROM kursus ORDER BY xp ASC;\n',
    solutionCode: 'SELECT nama, xp FROM kursus ORDER BY xp DESC LIMIT 2;\n',
  },
  {
    id: 'sql-4',
    trackId: 'sql',
    order: 4,
    chapter: 'Bab 4: Perbandingan Angka',
    title: 'Saring Kursus dengan XP >= 450',
    xp: 100,
    summary: 'Gunakan operator >= pada kolom numerik di klausa WHERE.',
    conceptTitle: 'Perbandingan Numerik di WHERE',
    conceptBody:
      'Kolom angka tidak memerlukan tanda kutip. Kamu bisa menggunakan >=, >, <=, atau < langsung setelah nama kolom.',
    conceptSnippet: 'SELECT nama FROM kursus WHERE xp > 400;',
    instructions:
      'Tampilkan kolom nama dan xp dari tabel kursus untuk semua baris yang memiliki xp >= 450.',
    goalText: 'Hasil menampilkan 3 kursus dengan nilai xp minimal 450.',
    hint: 'SELECT nama, xp FROM kursus WHERE xp >= 450;',
    starterCode: 'SELECT nama, xp FROM kursus;\n',
    solutionCode: 'SELECT nama, xp FROM kursus WHERE xp >= 450;\n',
  },
  {
    id: 'sql-5',
    trackId: 'sql',
    order: 5,
    chapter: 'Bab 5: Agregasi',
    title: 'Hitung Jumlah Total Kursus',
    xp: 125,
    summary: 'Gunakan fungsi agregasi COUNT(*) untuk menghitung jumlah baris.',
    conceptTitle: 'Fungsi Agregasi COUNT(*)',
    conceptBody:
      'COUNT(*) menghitung total baris yang cocok dengan query dan mengembalikannya sebagai satu baris ringkasan.',
    conceptSnippet: "SELECT COUNT(*) FROM kursus WHERE kategori = 'Web';",
    instructions:
      'Tulis query menggunakan SELECT COUNT(*) FROM kursus; untuk menghitung jumlah seluruh kursus di tabel.',
    goalText: 'Hasil tabel menampilkan 1 baris dengan nilai count sebesar 6.',
    hint: 'Tulis tepat: SELECT COUNT(*) FROM kursus;',
    starterCode: 'SELECT nama FROM kursus;\n',
    solutionCode: 'SELECT COUNT(*) FROM kursus;\n',
  },

  // C++ (5 missions - NEW)
  {
    id: 'cpp-1',
    trackId: 'cpp',
    order: 1,
    chapter: 'Bab 1: Output C++',
    title: 'Cetak Halo dari C++',
    xp: 50,
    summary: 'Tampilkan teks ke layar memakai std::cout dan operator <<.',
    conceptTitle: 'Output dengan std::cout',
    conceptBody:
      'Di C++, perintah std::cout << "teks"; mengirim teks ke output standar. Setiap pernyataan diakhiri titik koma (;).',
    conceptSnippet: '#include <iostream>\nint main() {\n  std::cout << "Siap!";\n}',
    instructions:
      'Ubah isi fungsi main() agar mencetak tepat teks "Halo, C++!" menggunakan std::cout.',
    goalText: 'Output konsol menampilkan "Halo, C++!".',
    hint: 'Tulis std::cout << "Halo, C++!" << std::endl; di dalam main().',
    starterCode:
      '#include <iostream>\n\nint main() {\n  std::cout << "" << std::endl;\n  return 0;\n}\n',
    solutionCode:
      '#include <iostream>\n\nint main() {\n  std::cout << "Halo, C++!" << std::endl;\n  return 0;\n}\n',
  },
  {
    id: 'cpp-2',
    trackId: 'cpp',
    order: 2,
    chapter: 'Bab 2: Tipe Data Statis',
    title: 'Jumlahkan Dua Integer',
    xp: 75,
    summary: 'Deklarasikan variabel int dan cetak hasil penjumlahannya.',
    conceptTitle: 'Tipe Data int di C++',
    conceptBody:
      'Setiap variabel di C++ memiliki tipe eksplisit seperti int untuk bilangan bulat sebelum nama variabelnya.',
    conceptSnippet: 'int x = 10;\nint y = 5;\nstd::cout << x + y;',
    instructions:
      'Diketahui int a = 40; dan int b = 25;. Simpan hasil a + b ke int total lalu cetak total memakai std::cout.',
    goalText: 'Output konsol mencetak angka 65.',
    hint: 'Ubah int total = 0; menjadi int total = a + b;',
    starterCode:
      '#include <iostream>\n\nint main() {\n  int a = 40;\n  int b = 25;\n  int total = 0;\n  std::cout << total << std::endl;\n  return 0;\n}\n',
    solutionCode:
      '#include <iostream>\n\nint main() {\n  int a = 40;\n  int b = 25;\n  int total = a + b;\n  std::cout << total << std::endl;\n  return 0;\n}\n',
  },
  {
    id: 'cpp-3',
    trackId: 'cpp',
    order: 3,
    chapter: 'Bab 3: Kondisi',
    title: 'Periksa Sisa Nyawa',
    xp: 100,
    summary: 'Gunakan if dan else di C++ untuk menentukan status permainan.',
    conceptTitle: 'Percabangan if / else di C++',
    conceptBody:
      'Kondisi C++ ditulis di dalam tanda kurung () dan blok kodenya dibungkus kurung kurawal { }.',
    conceptSnippet: 'if (skor >= 100) {\n  std::cout << "Menang";\n}',
    instructions:
      'Dengan int nyawa = 3;, tulis if (nyawa > 0) untuk mencetak "Masih Bermain" dan else untuk mencetak "Selesai".',
    goalText: 'Output konsol mencetak "Masih Bermain" dan struktur if/else tersedia.',
    hint: 'Gunakan if (nyawa > 0) { std::cout << "Masih Bermain" << std::endl; } else { ... }',
    starterCode:
      '#include <iostream>\n\nint main() {\n  int nyawa = 3;\n  std::cout << "Belum dicek" << std::endl;\n  return 0;\n}\n',
    solutionCode:
      '#include <iostream>\n\nint main() {\n  int nyawa = 3;\n  if (nyawa > 0) {\n    std::cout << "Masih Bermain" << std::endl;\n  } else {\n    std::cout << "Selesai" << std::endl;\n  }\n  return 0;\n}\n',
  },
  {
    id: 'cpp-4',
    trackId: 'cpp',
    order: 4,
    chapter: 'Bab 4: Perulangan For',
    title: 'Cetak Angka 1 sampai 3',
    xp: 100,
    summary: 'Jalankan loop for standar C++ untuk mencetak urutan angka.',
    conceptTitle: 'For Loop di C++',
    conceptBody:
      'Loop for terdiri dari tiga bagian: inisialisasi (int i = 1), kondisi berhenti (i <= 3), dan penambahan (i++).',
    conceptSnippet: 'for (int i = 1; i <= 3; i++) {\n  std::cout << i << std::endl;\n}',
    instructions:
      'Tulis for (int i = 1; i <= 3; i++) di dalam main() untuk mencetak angka 1, 2, dan 3.',
    goalText: 'Output konsol menampilkan tiga baris: 1, 2, 3.',
    hint: 'Di dalam badan loop tulis std::cout << i << std::endl;',
    starterCode:
      '#include <iostream>\n\nint main() {\n  // Tulis for loop dari 1 sampai 3\n  return 0;\n}\n',
    solutionCode:
      '#include <iostream>\n\nint main() {\n  for (int i = 1; i <= 3; i++) {\n    std::cout << i << std::endl;\n  }\n  return 0;\n}\n',
  },
  {
    id: 'cpp-5',
    trackId: 'cpp',
    order: 5,
    chapter: 'Bab 5: Fungsi C++',
    title: 'Fungsi Luas Persegi',
    xp: 125,
    summary: 'Buat fungsi int luas(int sisi) dan cetak hasilnya dari main().',
    conceptTitle: 'Mendefinisikan Fungsi di C++',
    conceptBody:
      'Fungsi C++ mendeklarasikan tipe kembalian di depan nama fungsi, misalnya int luas(int sisi) { return sisi * sisi; }.',
    conceptSnippet: 'int kuadrat(int n) {\n  return n * n;\n}',
    instructions:
      'Lengkapi fungsi int luas(int sisi) agar mengembalikan sisi * sisi, lalu cetak luas(6) di dalam main().',
    goalText: 'Output konsol menghasilkan 36 dari pemanggilan luas(6).',
    hint: 'Ganti return 0; pada fungsi luas menjadi return sisi * sisi;',
    starterCode:
      '#include <iostream>\n\nint luas(int sisi) {\n  return 0;\n}\n\nint main() {\n  std::cout << luas(6) << std::endl;\n  return 0;\n}\n',
    solutionCode:
      '#include <iostream>\n\nint luas(int sisi) {\n  return sisi * sisi;\n}\n\nint main() {\n  std::cout << luas(6) << std::endl;\n  return 0;\n}\n',
  },

  // Go (5 missions - NEW)
  {
    id: 'go-1',
    trackId: 'go',
    order: 1,
    chapter: 'Bab 1: Paket & fmt',
    title: 'Cetak Baris Pertama di Go',
    xp: 50,
    summary: 'Gunakan fmt.Println untuk mencetak pesan di fungsi main().',
    conceptTitle: 'Struktur Program Go',
    conceptBody:
      'Program Go dimulai dari package main dan func main(). Fungsi fmt.Println mencetak nilai diikuti baris baru tanpa titik koma.',
    conceptSnippet: 'package main\nimport "fmt"\nfunc main() {\n  fmt.Println("Siap!")\n}',
    instructions:
      'Lengkapi fungsi main() agar mencetak tepat teks "Mulai belajar Go" dengan fmt.Println().',
    goalText: 'Output konsol mencetak "Mulai belajar Go".',
    hint: 'Tulis fmt.Println("Mulai belajar Go") di dalam func main().',
    starterCode:
      'package main\n\nimport "fmt"\n\nfunc main() {\n  fmt.Println("")\n}\n',
    solutionCode:
      'package main\n\nimport "fmt"\n\nfunc main() {\n  fmt.Println("Mulai belajar Go")\n}\n',
  },
  {
    id: 'go-2',
    trackId: 'go',
    order: 2,
    chapter: 'Bab 2: Deklarasi Singkat',
    title: 'Hitung Poin dengan Operator :=',
    xp: 75,
    summary: 'Deklarasikan variabel memakai := lalu jumlahkan nilainya.',
    conceptTitle: 'Short Variable Declaration (:=)',
    conceptBody:
      'Di dalam fungsi Go, operator := langsung membuat variabel baru sekaligus menebak tipenya dari nilai di sebelah kanan.',
    conceptSnippet: 'harga := 50\npajak := 5\nfmt.Println(harga + pajak)',
    instructions:
      'Dengan skor := 80 dan bonus := 20, buat total := skor + bonus lalu cetak memakai fmt.Println(total).',
    goalText: 'Output konsol mencetak angka 100.',
    hint: 'Ubah total := 0 menjadi total := skor + bonus.',
    starterCode:
      'package main\n\nimport "fmt"\n\nfunc main() {\n  skor := 80\n  bonus := 20\n  total := 0\n  fmt.Println(total)\n}\n',
    solutionCode:
      'package main\n\nimport "fmt"\n\nfunc main() {\n  skor := 80\n  bonus := 20\n  total := skor + bonus\n  fmt.Println(total)\n}\n',
  },
  {
    id: 'go-3',
    trackId: 'go',
    order: 3,
    chapter: 'Bab 3: Kondisi Go',
    title: 'Cek Kode Status HTTP',
    xp: 100,
    summary: 'Tulis if/else bergaya Go tanpa tanda kurung kondisi.',
    conceptTitle: 'Percabangan if di Go',
    conceptBody:
      'Berbeda dengan C++ atau JavaScript, Go tidak memakai tanda kurung di sekitar kondisi if, namun kurung kurawal { } tetap wajib.',
    conceptSnippet: 'if kode == 200 {\n  fmt.Println("OK")\n}',
    instructions:
      'Dengan status := 200, tulis if status == 200 { fmt.Println("Server Aktif") } else { fmt.Println("Gangguan") }.',
    goalText: 'Output konsol mencetak "Server Aktif" menggunakan percabangan if/else.',
    hint: 'Pastikan kurung buka { berada pada baris yang sama dengan if dan else.',
    starterCode:
      'package main\n\nimport "fmt"\n\nfunc main() {\n  status := 200\n  fmt.Println("Belum diperiksa")\n}\n',
    solutionCode:
      'package main\n\nimport "fmt"\n\nfunc main() {\n  status := 200\n  if status == 200 {\n    fmt.Println("Server Aktif")\n  } else {\n    fmt.Println("Gangguan")\n  }\n}\n',
  },
  {
    id: 'go-4',
    trackId: 'go',
    order: 4,
    chapter: 'Bab 4: Loop Tunggal Go',
    title: 'Loop Angka 1 sampai 4',
    xp: 100,
    summary: 'Gunakan for loop khas Go untuk mencetak empat angka berurutan.',
    conceptTitle: 'For sebagai Satu-Satunya Loop di Go',
    conceptBody:
      'Go hanya memiliki kata kunci for untuk semua perulangan, ditulis tanpa tanda kurung: for i := 1; i <= 4; i++ { ... }.',
    conceptSnippet: 'for i := 1; i <= 3; i++ {\n  fmt.Println(i)\n}',
    instructions:
      'Tulis for i := 1; i <= 4; i++ di dalam main() untuk mencetak angka 1, 2, 3, dan 4.',
    goalText: 'Output konsol menampilkan empat baris: 1, 2, 3, 4.',
    hint: 'Di dalam blok for, panggil fmt.Println(i).',
    starterCode:
      'package main\n\nimport "fmt"\n\nfunc main() {\n  // Cetak 1 sampai 4 memakai for\n}\n',
    solutionCode:
      'package main\n\nimport "fmt"\n\nfunc main() {\n  for i := 1; i <= 4; i++ {\n    fmt.Println(i)\n  }\n}\n',
  },
  {
    id: 'go-5',
    trackId: 'go',
    order: 5,
    chapter: 'Bab 5: Fungsi Go',
    title: 'Fungsi Penambah XP',
    xp: 125,
    summary: 'Definisikan func tambahXP(a int, b int) int lalu panggil di main().',
    conceptTitle: 'Fungsi dan Tipe Kembalian di Go',
    conceptBody:
      'Pada Go, tipe parameter ditulis setelah nama variabel, dan tipe nilai kembali ditulis setelah daftar parameter.',
    conceptSnippet: 'func kurang(a int, b int) int {\n  return a - b\n}',
    instructions:
      'Lengkapi fungsi tambahXP(a int, b int) int agar mengembalikan a + b, lalu cetak hasil tambahXP(75, 50).',
    goalText: 'Output konsol mencetak 125 dari pemanggilan tambahXP(75, 50).',
    hint: 'Ganti return 0 menjadi return a + b.',
    starterCode:
      'package main\n\nimport "fmt"\n\nfunc tambahXP(a int, b int) int {\n  return 0\n}\n\nfunc main() {\n  fmt.Println(tambahXP(75, 50))\n}\n',
    solutionCode:
      'package main\n\nimport "fmt"\n\nfunc tambahXP(a int, b int) int {\n  return a + b\n}\n\nfunc main() {\n  fmt.Println(tambahXP(75, 50))\n}\n',
  },
]

export const SQL_SEED_TABLE: Array<Record<string, string | number>> = [
  { id: 1, nama: 'Python Dasar', kategori: 'Pemula', xp: 450 },
  { id: 2, nama: 'JavaScript Interaktif', kategori: 'Web', xp: 450 },
  { id: 3, nama: 'HTML & CSS Layout', kategori: 'Web', xp: 450 },
  { id: 4, nama: 'SQL Query Dasar', kategori: 'Data', xp: 450 },
  { id: 5, nama: 'C++ Dasar', kategori: 'Sistem', xp: 450 },
  { id: 6, nama: 'Go Dasar', kategori: 'Backend', xp: 450 },
]

// Distinct XP values for sorting/filtering exercises in SQL missions 3 and 4
export const SQL_TABLE_ROWS: Array<Record<string, string | number>> = [
  { id: 1, nama: 'Python Dasar', kategori: 'Pemula', xp: 420 },
  { id: 2, nama: 'JavaScript Interaktif', kategori: 'Web', xp: 480 },
  { id: 3, nama: 'HTML & CSS Layout', kategori: 'Web', xp: 410 },
  { id: 4, nama: 'SQL Query Dasar', kategori: 'Data', xp: 465 },
  { id: 5, nama: 'C++ Dasar', kategori: 'Sistem', xp: 450 },
  { id: 6, nama: 'Go Dasar', kategori: 'Backend', xp: 435 },
]
