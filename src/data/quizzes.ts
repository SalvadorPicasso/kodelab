export type QuizTrackId = 'python' | 'javascript' | 'java' | 'cpp' | 'sql'

export type QuizTier = 'pemula' | 'menengah' | 'mahir'

export type QuizType = 'KONSEP' | 'OUTPUT' | 'ISI' | 'DEBUG'

export interface QuizTrack {
  id: QuizTrackId
  name: string
  shortLabel: string
  codeLang: string
  tagline: string
  description: string
}

export interface QuizQuestion {
  id: string
  trackId: QuizTrackId
  level: number
  tier: QuizTier
  topic: string
  type: QuizType
  prompt: string
  code?: string
  options: [string, string, string, string]
  answerIndex: 0 | 1 | 2 | 3
  explanation: string
  xp: number
}

export interface BossProject {
  trackId: QuizTrackId
  tier: QuizTier
  afterLevel: number
  title: string
  description: string
}

export const QUIZ_TIERS: { id: QuizTier; label: string; range: string; xp: number }[] = [
  { id: 'pemula', label: 'Pemula', range: 'Level 1-10', xp: 10 },
  { id: 'menengah', label: 'Menengah', range: 'Level 11-20', xp: 20 },
  { id: 'mahir', label: 'Mahir', range: 'Level 21-30', xp: 30 },
]

export const QUIZ_TRACKS: QuizTrack[] = [
  {
    id: 'python',
    name: 'Kuis Python',
    shortLabel: 'Python',
    codeLang: 'python',
    tagline: '30 level dari print() hingga decorator & kompleksitas data.',
    description: 'Uji pemahaman sintaks, struktur data, OOP, generator, dan efisiensi Python secara bertahap.',
  },
  {
    id: 'javascript',
    name: 'Kuis JavaScript',
    shortLabel: 'JavaScript',
    codeLang: 'javascript',
    tagline: '30 level dari console.log() hingga event loop & debounce.',
    description: 'Latih logika tipe data, array method, DOM, closure, Promise, dan async/await.',
  },
  {
    id: 'java',
    name: 'Kuis Java',
    shortLabel: 'Java',
    codeLang: 'java',
    tagline: '30 level dari main() hingga Stream API & concurrency.',
    description: 'Pahami tipe statis, OOP, interface, generics, exception handling, dan synchronized.',
  },
  {
    id: 'cpp',
    name: 'Kuis C++',
    shortLabel: 'C++',
    codeLang: 'cpp',
    tagline: '30 level dari cout hingga smart pointer & kompleksitas STL.',
    description: 'Kuasai referensi, pointer, struct, virtual function, manajemen memori, dan template.',
  },
  {
    id: 'sql',
    name: 'Kuis SQL',
    shortLabel: 'SQL',
    codeLang: 'sql',
    tagline: '30 level dari SELECT hingga transaksi & pencegahan SQL injection.',
    description: 'Semua soal memakai satu dataset contoh (siswa, kursus, pendaftaran) untuk latihan terpadu.',
  },
]

export const SQL_QUIZ_DATASET = {
  siswa: [
    { id: 1, nama: 'Andi', umur: 15, kota: 'Jakarta', nilai: 85 },
    { id: 2, nama: 'Budi', umur: 16, kota: 'Bandung', nilai: 70 },
    { id: 3, nama: 'Citra', umur: 15, kota: 'Jakarta', nilai: 92 },
    { id: 4, nama: 'Dewi', umur: 17, kota: 'Surabaya', nilai: 65 },
    { id: 5, nama: 'Eka', umur: 16, kota: 'Bandung', nilai: null },
  ],
  kursus: [
    { id: 1, nama: 'Python' },
    { id: 2, nama: 'JavaScript' },
    { id: 3, nama: 'SQL' },
  ],
  pendaftaran: [
    { siswa_id: 1, kursus_id: 1 },
    { siswa_id: 1, kursus_id: 2 },
    { siswa_id: 2, kursus_id: 1 },
    { siswa_id: 3, kursus_id: 3 },
    { siswa_id: 4, kursus_id: 2 },
  ],
}

export const QUIZ_BOSS_PROJECTS: BossProject[] = [
  {
    "trackId": "python",
    "tier": "pemula",
    "afterLevel": 10,
    "title": "Kalkulator & Tebak Angka",
    "description": "program meminta dua angka + operator lalu menampilkan hasil; lalu game tebak angka 1–100 dengan petunjuk \"terlalu besar/kecil\"."
  },
  {
    "trackId": "python",
    "tier": "menengah",
    "afterLevel": 20,
    "title": "Aplikasi To-Do List CLI",
    "description": "tambah/hapus/tandai tugas, simpan ke file `.txt`/JSON, tangani input tidak valid dengan `try/except`."
  },
  {
    "trackId": "python",
    "tier": "mahir",
    "afterLevel": 30,
    "title": "Sistem Perpustakaan OOP",
    "description": "class `Buku`, `Anggota`, `Perpustakaan`; fitur pinjam/kembali, pencarian cepat dengan dict/set, laporan memakai comprehension, decorator untuk logging, dan unit test sederhana."
  },
  {
    "trackId": "javascript",
    "tier": "pemula",
    "afterLevel": 10,
    "title": "Kalkulator Web",
    "description": "halaman HTML dengan input dua angka & tombol operasi; hasil ditampilkan menggunakan JavaScript."
  },
  {
    "trackId": "javascript",
    "tier": "menengah",
    "afterLevel": 20,
    "title": "To-Do App Interaktif",
    "description": "tambah/hapus/centang tugas di halaman web, filter \"Semua/Aktif/Selesai\", simpan di `localStorage`."
  },
  {
    "trackId": "javascript",
    "tier": "mahir",
    "afterLevel": 30,
    "title": "Aplikasi Cuaca/Film dengan API",
    "description": "ambil data dari API publik pakai `fetch` + `async/await`, pencarian dengan debounce, penanganan error & loading state, kode dipecah menjadi module/class."
  },
  {
    "trackId": "java",
    "tier": "pemula",
    "afterLevel": 10,
    "title": "Konversi Nilai & Kalkulator BMI",
    "description": "input dengan `Scanner`, hitung BMI, tampilkan kategori memakai if/else."
  },
  {
    "trackId": "java",
    "tier": "menengah",
    "afterLevel": 20,
    "title": "Manajemen Data Siswa",
    "description": "class `Siswa` (private + getter/setter), simpan di `ArrayList`, fitur tambah/cari/hapus/rata-rata nilai, validasi dengan exception."
  },
  {
    "trackId": "java",
    "tier": "mahir",
    "afterLevel": 30,
    "title": "Sistem Bank Sederhana",
    "description": "interface `Rekening`, class `Tabungan` & `Giro` (polymorphism), `HashMap` untuk data nasabah, Stream untuk laporan, transfer yang aman dengan `synchronized`, dan unit test JUnit."
  },
  {
    "trackId": "cpp",
    "tier": "pemula",
    "afterLevel": 10,
    "title": "Program Kasir Sederhana",
    "description": "input harga & jumlah barang dalam loop, hitung total, diskon bertingkat dengan if/else, cetak struk."
  },
  {
    "trackId": "cpp",
    "tier": "menengah",
    "afterLevel": 20,
    "title": "Aplikasi Inventaris",
    "description": "`struct/class Barang`, simpan di `vector`, fitur tambah/hapus/cari/urutkan, fungsi dengan pass by reference."
  },
  {
    "trackId": "cpp",
    "tier": "mahir",
    "afterLevel": 30,
    "title": "Game Teks RPG / Simulasi Bank",
    "description": "hierarki class dengan `virtual` & abstract class, `unique_ptr` untuk objek, template untuk inventaris, `unordered_map` untuk pencarian cepat, tanpa memory leak (cek dengan Valgrind/ASan)."
  },
  {
    "trackId": "sql",
    "tier": "pemula",
    "afterLevel": 10,
    "title": "Database Toko Buku",
    "description": "buat tabel `buku`, isi 10 data, lalu tulis 10 query pencarian (filter harga, penulis, urutan terlaris)."
  },
  {
    "trackId": "sql",
    "tier": "menengah",
    "afterLevel": 20,
    "title": "Laporan Sekolah",
    "description": "rancang tabel `siswa`, `guru`, `mapel`, `nilai`; tulis query laporan rata-rata per kelas, ranking per mapel, dan siswa tanpa nilai."
  },
  {
    "trackId": "sql",
    "tier": "mahir",
    "afterLevel": 30,
    "title": "Database E-Commerce",
    "description": "rancang skema ternormalisasi (users, produk, pesanan, detail_pesanan) dengan PK/FK, index, transaksi checkout, laporan penjualan bulanan memakai CTE & window function, serta query aman dari SQL injection."
  }
]

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    "id": "py-q-01",
    "trackId": "python",
    "level": 1,
    "tier": "pemula",
    "topic": "Menampilkan Output",
    "type": "KONSEP",
    "prompt": "Fungsi apa yang digunakan untuk menampilkan teks ke layar di Python?",
    "options": [
      "`echo()`",
      "`print()`",
      "`show()`",
      "`console.log()`"
    ],
    "answerIndex": 1,
    "explanation": "`print()` adalah fungsi bawaan untuk mencetak output.",
    "xp": 10
  },
  {
    "id": "py-q-02",
    "trackId": "python",
    "level": 2,
    "tier": "pemula",
    "topic": "Variabel",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "5",
      "3",
      "8",
      "x + 3"
    ],
    "answerIndex": 2,
    "explanation": "nilai x diperbarui menjadi 5 + 3 = 8.",
    "xp": 10,
    "code": "x = 5\nx = x + 3\nprint(x)"
  },
  {
    "id": "py-q-03",
    "trackId": "python",
    "level": 3,
    "tier": "pemula",
    "topic": "Tipe Data",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "`<class 'int'>`",
      "`<class 'float'>`",
      "`<class 'str'>`",
      "`<class 'decimal'>`"
    ],
    "answerIndex": 1,
    "explanation": "bilangan desimal bertipe `float`.",
    "xp": 10,
    "code": "print(type(3.14))"
  },
  {
    "id": "py-q-04",
    "trackId": "python",
    "level": 4,
    "tier": "pemula",
    "topic": "String",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "`Code dex`",
      "`Codedex`",
      "Error",
      "`\"Code\"+\"dex\"`"
    ],
    "answerIndex": 1,
    "explanation": "operator `+` menggabungkan string tanpa spasi.",
    "xp": 10,
    "code": "print(\"Code\" + \"dex\")"
  },
  {
    "id": "py-q-05",
    "trackId": "python",
    "level": 5,
    "tier": "pemula",
    "topic": "Konversi Tipe",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "73",
      "10",
      "Error",
      "\"10\""
    ],
    "answerIndex": 1,
    "explanation": "`int(\"7\")` mengubah string menjadi integer 7.",
    "xp": 10,
    "code": "angka = \"7\"\nprint(int(angka) + 3)"
  },
  {
    "id": "py-q-06",
    "trackId": "python",
    "level": 6,
    "tier": "pemula",
    "topic": "Operator Aritmatika",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "3.4 2",
      "3 2",
      "2 3",
      "3 3"
    ],
    "answerIndex": 1,
    "explanation": "`//` pembagian bulat (3), `%` sisa bagi (2).",
    "xp": 10,
    "code": "print(17 // 5, 17 % 5)"
  },
  {
    "id": "py-q-07",
    "trackId": "python",
    "level": 7,
    "tier": "pemula",
    "topic": "Boolean & Logika",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "True",
      "False",
      "5",
      "Error"
    ],
    "answerIndex": 1,
    "explanation": "`and` bernilai True hanya jika kedua sisi True; `2 > 4` False.",
    "xp": 10,
    "code": "print(5 > 3 and 2 > 4)"
  },
  {
    "id": "py-q-08",
    "trackId": "python",
    "level": 8,
    "tier": "pemula",
    "topic": "Percabangan",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "A",
      "B",
      "C",
      "B dan C"
    ],
    "answerIndex": 1,
    "explanation": "kondisi pertama False, kondisi `elif` True, sisanya dilewati.",
    "xp": 10,
    "code": "nilai = 75\nif nilai >= 80:\n    print(\"A\")\nelif nilai >= 70:\n    print(\"B\")\nelse:\n    print(\"C\")"
  },
  {
    "id": "py-q-09",
    "trackId": "python",
    "level": 9,
    "tier": "pemula",
    "topic": "Perulangan for",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "`0 1 2 3`",
      "`1 2 3 4`",
      "`1 2 3`",
      "`1 4`"
    ],
    "answerIndex": 2,
    "explanation": "`range(1, 4)` menghasilkan 1, 2, 3 (batas akhir tidak ikut).",
    "xp": 10,
    "code": "for i in range(1, 4):\n    print(i, end=\" \")"
  },
  {
    "id": "py-q-10",
    "trackId": "python",
    "level": 10,
    "tier": "pemula",
    "topic": "Perulangan while",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "9",
      "10",
      "12",
      "Loop tak berhenti"
    ],
    "answerIndex": 2,
    "explanation": "n: 3 → 6 → 9 → 12; saat 12 kondisi False, loop berhenti.",
    "xp": 10,
    "code": "n = 0\nwhile n < 10:\n    n += 3\nprint(n)"
  },
  {
    "id": "py-q-11",
    "trackId": "python",
    "level": 11,
    "tier": "menengah",
    "topic": "List & Indeks",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "apel",
      "jeruk",
      "mangga",
      "IndexError"
    ],
    "answerIndex": 2,
    "explanation": "indeks negatif dihitung dari belakang; `-1` = elemen terakhir.",
    "xp": 20,
    "code": "buah = [\"apel\", \"jeruk\", \"mangga\"]\nprint(buah[-1])"
  },
  {
    "id": "py-q-12",
    "trackId": "python",
    "level": 12,
    "tier": "menengah",
    "topic": "Slicing",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "`[1, 2, 3, 4]`",
      "`[1, 2, 3]`",
      "`[0, 1, 2, 3]`",
      "`[2, 3, 4]`"
    ],
    "answerIndex": 1,
    "explanation": "slicing `[awal:akhir]` mengambil indeks 1 sampai 3.",
    "xp": 20,
    "code": "angka = [0, 1, 2, 3, 4, 5]\nprint(angka[1:4])"
  },
  {
    "id": "py-q-13",
    "trackId": "python",
    "level": 13,
    "tier": "menengah",
    "topic": "Method List",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "`[3, 1, 2, 5]`",
      "`[1, 2, 3, 5]`",
      "`[5, 3, 2, 1]`",
      "`None`"
    ],
    "answerIndex": 1,
    "explanation": "`append` menambah di akhir, `sort` mengurutkan naik.",
    "xp": 20,
    "code": "a = [3, 1, 2]\na.append(5)\na.sort()\nprint(a)"
  },
  {
    "id": "py-q-14",
    "trackId": "python",
    "level": 14,
    "tier": "menengah",
    "topic": "Dictionary",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "15",
      "16",
      "\"151\"",
      "KeyError"
    ],
    "answerIndex": 1,
    "explanation": "nilai dengan key `\"umur\"` ditambah 1.",
    "xp": 20,
    "code": "siswa = {\"nama\": \"Budi\", \"umur\": 15}\nsiswa[\"umur\"] += 1\nprint(siswa[\"umur\"])"
  },
  {
    "id": "py-q-15",
    "trackId": "python",
    "level": 15,
    "tier": "menengah",
    "topic": "Tuple",
    "type": "DEBUG",
    "prompt": "Apa yang terjadi?",
    "options": [
      "t menjadi (10, 2, 3)",
      "TypeError",
      "t menjadi (10, 1, 2, 3)",
      "Tidak terjadi apa-apa"
    ],
    "answerIndex": 1,
    "explanation": "tuple bersifat *immutable* (tidak bisa diubah).",
    "xp": 20,
    "code": "t = (1, 2, 3)\nt[0] = 10"
  },
  {
    "id": "py-q-16",
    "trackId": "python",
    "level": 16,
    "tier": "menengah",
    "topic": "Set",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "6",
      "3",
      "1",
      "Error"
    ],
    "answerIndex": 1,
    "explanation": "set otomatis menghapus duplikat → {1, 2, 3}.",
    "xp": 20,
    "code": "print(len({1, 2, 2, 3, 3, 3}))"
  },
  {
    "id": "py-q-17",
    "trackId": "python",
    "level": 17,
    "tier": "menengah",
    "topic": "Fungsi & Parameter Default",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "8 12",
      "4 12",
      "8 7",
      "Error"
    ],
    "answerIndex": 0,
    "explanation": "`kali(4)` memakai b=2 → 8; `kali(4, 3)` → 12.",
    "xp": 20,
    "code": "def kali(a, b=2):\n    return a * b\n\nprint(kali(4), kali(4, 3))"
  },
  {
    "id": "py-q-18",
    "trackId": "python",
    "level": 18,
    "tier": "menengah",
    "topic": "Scope Variabel",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "5",
      "10",
      "Error",
      "None"
    ],
    "answerIndex": 1,
    "explanation": "`x` di dalam fungsi adalah variabel lokal, tidak mengubah `x` global.",
    "xp": 20,
    "code": "x = 10\ndef ubah():\n    x = 5\nubah()\nprint(x)"
  },
  {
    "id": "py-q-19",
    "trackId": "python",
    "level": 19,
    "tier": "menengah",
    "topic": "f-string",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "`{nama} berumur {umur + 1} tahun`",
      "`Ani berumur 12 tahun`",
      "`Ani berumur 13 tahun`",
      "Error"
    ],
    "answerIndex": 2,
    "explanation": "ekspresi di dalam `{}` dievaluasi.",
    "xp": 20,
    "code": "nama = \"Ani\"\numur = 12\nprint(f\"{nama} berumur {umur + 1} tahun\")"
  },
  {
    "id": "py-q-20",
    "trackId": "python",
    "level": 20,
    "tier": "menengah",
    "topic": "Error Handling",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "`Tidak bisa`",
      "`Selesai`",
      "`Tidak bisa` lalu `Selesai`",
      "Program crash"
    ],
    "answerIndex": 2,
    "explanation": "error ditangkap `except`, dan `finally` selalu dijalankan.",
    "xp": 20,
    "code": "try:\n    print(10 / 0)\nexcept ZeroDivisionError:\n    print(\"Tidak bisa\")\nfinally:\n    print(\"Selesai\")"
  },
  {
    "id": "py-q-21",
    "trackId": "python",
    "level": 21,
    "tier": "mahir",
    "topic": "List Comprehension",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "`[0, 1, 4, 9, 16]`",
      "`[0, 4, 16]`",
      "`[1, 9]`",
      "`[4, 16]`"
    ],
    "answerIndex": 1,
    "explanation": "x genap: 0, 2, 4 → dikuadratkan 0, 4, 16.",
    "xp": 30,
    "code": "print([x**2 for x in range(5) if x % 2 == 0])"
  },
  {
    "id": "py-q-22",
    "trackId": "python",
    "level": 22,
    "tier": "mahir",
    "topic": "Lambda & sorted",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "`['apel', 'kiwi', 'pisang']`",
      "`['kiwi', 'apel', 'pisang']`",
      "`['pisang', 'kiwi', 'apel']`",
      "Error"
    ],
    "answerIndex": 1,
    "explanation": "diurutkan berdasarkan panjang; \"kiwi\" & \"apel\" sama panjang (4) sehingga urutan aslinya dipertahankan (*stable sort*).",
    "xp": 30,
    "code": "print(sorted([\"pisang\", \"kiwi\", \"apel\"], key=len))"
  },
  {
    "id": "py-q-23",
    "trackId": "python",
    "level": 23,
    "tier": "mahir",
    "topic": "*args & **kwargs",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "(4, 0)",
      "(3, 1)",
      "(1, 3)",
      "Error"
    ],
    "answerIndex": 1,
    "explanation": "argumen posisi masuk ke `args` (3), argumen bernama ke `kwargs` (1).",
    "xp": 30,
    "code": "def f(*args, **kwargs):\n    return len(args), len(kwargs)\n\nprint(f(1, 2, 3, a=4))"
  },
  {
    "id": "py-q-24",
    "trackId": "python",
    "level": 24,
    "tier": "mahir",
    "topic": "Class & Object",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "`Kucing: Meong`",
      "`Tom: Meong`",
      "`self.nama: Meong`",
      "Error"
    ],
    "answerIndex": 1,
    "explanation": "`__init__` menyimpan nama ke atribut objek.",
    "xp": 30,
    "code": "class Kucing:\n    def __init__(self, nama):\n        self.nama = nama\n    def suara(self):\n        return f\"{self.nama}: Meong\"\n\nprint(Kucing(\"Tom\").suara())"
  },
  {
    "id": "py-q-25",
    "trackId": "python",
    "level": 25,
    "tier": "mahir",
    "topic": "Inheritance & Polymorphism",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "`['...', '...']`",
      "`['Guk', 'Guk']`",
      "`['...', 'Guk']`",
      "Error"
    ],
    "answerIndex": 2,
    "explanation": "`Anjing` meng-*override* method `suara`.",
    "xp": 30,
    "code": "class Hewan:\n    def suara(self): return \"...\"\nclass Anjing(Hewan):\n    def suara(self): return \"Guk\"\n\nprint([h.suara() for h in [Hewan(), Anjing()]])"
  },
  {
    "id": "py-q-26",
    "trackId": "python",
    "level": 26,
    "tier": "mahir",
    "topic": "Jebakan Default Mutable",
    "type": "DEBUG",
    "prompt": "Apa yang terjadi atau apa masalah pada kode berikut?",
    "options": [
      "`[2]`",
      "`[1, 2]`",
      "`[]`",
      "Error"
    ],
    "answerIndex": 1,
    "explanation": "list default dibuat **sekali** saat fungsi didefinisikan. Solusi: `daftar=None` lalu buat list baru di dalam fungsi.",
    "xp": 30,
    "code": "def tambah(item, daftar=[]):\n    daftar.append(item)\n    return daftar\n\ntambah(1)\nprint(tambah(2))"
  },
  {
    "id": "py-q-27",
    "trackId": "python",
    "level": 27,
    "tier": "mahir",
    "topic": "Rekursi",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "15",
      "25",
      "120",
      "RecursionError"
    ],
    "answerIndex": 2,
    "explanation": "faktorial 5 = 5×4×3×2×1 = 120.",
    "xp": 30,
    "code": "def f(n):\n    return 1 if n <= 1 else n * f(n - 1)\n\nprint(f(5))"
  },
  {
    "id": "py-q-28",
    "trackId": "python",
    "level": 28,
    "tier": "mahir",
    "topic": "Generator",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "`1 1`",
      "`1 2`",
      "`[1, 2]`",
      "StopIteration"
    ],
    "answerIndex": 1,
    "explanation": "generator melanjutkan dari `yield` terakhir setiap `next()`.",
    "xp": 30,
    "code": "def gen():\n    yield 1\n    yield 2\n\ng = gen()\nprint(next(g), next(g))"
  },
  {
    "id": "py-q-29",
    "trackId": "python",
    "level": 29,
    "tier": "mahir",
    "topic": "Decorator",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "5",
      "10",
      "7",
      "Error"
    ],
    "answerIndex": 1,
    "explanation": "decorator membungkus fungsi: (2+3)×2 = 10.",
    "xp": 30,
    "code": "def dobel(fn):\n    def wrapper(*a):\n        return fn(*a) * 2\n    return wrapper\n\n@dobel\ndef tambah(a, b):\n    return a + b\n\nprint(tambah(2, 3))"
  },
  {
    "id": "py-q-30",
    "trackId": "python",
    "level": 30,
    "tier": "mahir",
    "topic": "Efisiensi Struktur Data",
    "type": "KONSEP",
    "prompt": "Kamu perlu mengecek `x in data` jutaan kali pada 1 juta elemen. Struktur mana yang paling cepat?",
    "options": [
      "`list`",
      "`tuple`",
      "`set`",
      "`str`"
    ],
    "answerIndex": 2,
    "explanation": "`set` memakai hash table: pencarian rata-rata O(1), sedangkan list/tuple O(n).",
    "xp": 30
  },
  {
    "id": "js-q-01",
    "trackId": "javascript",
    "level": 1,
    "tier": "pemula",
    "topic": "Output",
    "type": "KONSEP",
    "prompt": "Perintah untuk menampilkan pesan di console browser adalah…",
    "options": [
      "`print()`",
      "`console.log()`",
      "`echo`",
      "`System.out.println()`"
    ],
    "answerIndex": 1,
    "explanation": "Jawaban yang tepat adalah B.",
    "xp": 10
  },
  {
    "id": "js-q-02",
    "trackId": "javascript",
    "level": 2,
    "tier": "pemula",
    "topic": "let vs const",
    "type": "DEBUG",
    "prompt": "Apa yang terjadi atau apa masalah pada kode berikut?",
    "options": [
      "x menjadi 10",
      "TypeError: Assignment to constant variable",
      "x tetap 5 tanpa error",
      "undefined"
    ],
    "answerIndex": 1,
    "explanation": "variabel `const` tidak bisa di-*assign* ulang. Gunakan `let` jika nilainya berubah.",
    "xp": 10,
    "code": "const x = 5;\nx = 10;"
  },
  {
    "id": "js-q-03",
    "trackId": "javascript",
    "level": 3,
    "tier": "pemula",
    "topic": "typeof",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "number",
      "string",
      "text",
      "object"
    ],
    "answerIndex": 1,
    "explanation": "apa pun di dalam tanda kutip adalah string.",
    "xp": 10,
    "code": "console.log(typeof \"10\");"
  },
  {
    "id": "js-q-04",
    "trackId": "javascript",
    "level": 4,
    "tier": "pemula",
    "topic": "Type Coercion",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "8 2",
      "53 2",
      "53 53",
      "NaN 2"
    ],
    "answerIndex": 1,
    "explanation": "`+` dengan string = penggabungan; `-` memaksa konversi ke angka.",
    "xp": 10,
    "code": "console.log(\"5\" + 3, \"5\" - 3);"
  },
  {
    "id": "js-q-05",
    "trackId": "javascript",
    "level": 5,
    "tier": "pemula",
    "topic": "== vs ===",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "true true",
      "false false",
      "true false",
      "false true"
    ],
    "answerIndex": 2,
    "explanation": "`==` mengonversi tipe dulu; `===` membandingkan nilai **dan** tipe. Biasakan pakai `===`.",
    "xp": 10,
    "code": "console.log(0 == \"0\", 0 === \"0\");"
  },
  {
    "id": "js-q-06",
    "trackId": "javascript",
    "level": 6,
    "tier": "pemula",
    "topic": "Template Literal",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "`Total: ${2 * 3}`",
      "`Total: 6`",
      "`Total: 2 * 3`",
      "Error"
    ],
    "answerIndex": 1,
    "explanation": "Jawaban yang tepat adalah B.",
    "xp": 10,
    "code": "console.log(`Total: ${2 * 3}`);"
  },
  {
    "id": "js-q-07",
    "trackId": "javascript",
    "level": 7,
    "tier": "pemula",
    "topic": "Operator Ternary",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "Dewasa",
      "Remaja",
      "true",
      "17"
    ],
    "answerIndex": 1,
    "explanation": "Jawaban yang tepat adalah B.",
    "xp": 10,
    "code": "let umur = 17;\nlet status = umur >= 18 ? \"Dewasa\" : \"Remaja\";\nconsole.log(status);"
  },
  {
    "id": "js-q-08",
    "trackId": "javascript",
    "level": 8,
    "tier": "pemula",
    "topic": "Perulangan for",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "3",
      "6",
      "2",
      "0"
    ],
    "answerIndex": 0,
    "explanation": "0 + 1 + 2 = 3.",
    "xp": 10,
    "code": "let sum = 0;\nfor (let i = 0; i < 3; i++) {\n  sum += i;\n}\nconsole.log(sum);"
  },
  {
    "id": "js-q-09",
    "trackId": "javascript",
    "level": 9,
    "tier": "pemula",
    "topic": "Array Dasar",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "3 10",
      "2 20",
      "3 20",
      "30 20"
    ],
    "answerIndex": 2,
    "explanation": "indeks dimulai dari 0.",
    "xp": 10,
    "code": "const arr = [10, 20, 30];\nconsole.log(arr.length, arr[1]);"
  },
  {
    "id": "js-q-10",
    "trackId": "javascript",
    "level": 10,
    "tier": "pemula",
    "topic": "Function",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "Hai nama",
      "Hai Rina",
      "undefined",
      "sapa(\"Rina\")"
    ],
    "answerIndex": 1,
    "explanation": "Jawaban yang tepat adalah B.",
    "xp": 10,
    "code": "function sapa(nama) {\n  return \"Hai \" + nama;\n}\nconsole.log(sapa(\"Rina\"));"
  },
  {
    "id": "js-q-11",
    "trackId": "javascript",
    "level": 11,
    "tier": "menengah",
    "topic": "Arrow Function",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "8",
      "16",
      "44",
      "undefined"
    ],
    "answerIndex": 1,
    "explanation": "Jawaban yang tepat adalah B.",
    "xp": 20,
    "code": "const kuadrat = x => x * x;\nconsole.log(kuadrat(4));"
  },
  {
    "id": "js-q-12",
    "trackId": "javascript",
    "level": 12,
    "tier": "menengah",
    "topic": "Method Array",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "`[0, 1, 2, 3]`",
      "`[0, 1, 2]`",
      "`[1, 2, 0]`",
      "`[1, 2]`"
    ],
    "answerIndex": 1,
    "explanation": "push tambah di akhir, pop hapus di akhir, unshift tambah di awal.",
    "xp": 20,
    "code": "let a = [1, 2];\na.push(3);\na.pop();\na.unshift(0);\nconsole.log(a);"
  },
  {
    "id": "js-q-13",
    "trackId": "javascript",
    "level": 13,
    "tier": "menengah",
    "topic": "map",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "`[1, 2, 3]`",
      "`[2, 4, 6]`",
      "12",
      "`[1, 4, 9]`"
    ],
    "answerIndex": 1,
    "explanation": "`map` membuat array baru dari hasil fungsi.",
    "xp": 20,
    "code": "console.log([1, 2, 3].map(n => n * 2));"
  },
  {
    "id": "js-q-14",
    "trackId": "javascript",
    "level": 14,
    "tier": "menengah",
    "topic": "filter & reduce",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "10",
      "4",
      "6",
      "`[2, 4]`"
    ],
    "answerIndex": 2,
    "explanation": "filter → [2, 4], reduce → 2 + 4 = 6.",
    "xp": 20,
    "code": "const hasil = [1, 2, 3, 4]\n  .filter(n => n % 2 === 0)\n  .reduce((acc, n) => acc + n, 0);\nconsole.log(hasil);"
  },
  {
    "id": "js-q-15",
    "trackId": "javascript",
    "level": 15,
    "tier": "menengah",
    "topic": "Object",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "2",
      "3",
      "Error karena const",
      "undefined"
    ],
    "answerIndex": 1,
    "explanation": "`const` mengunci *referensi*, bukan isi object; properti tetap bisa ditambah.",
    "xp": 20,
    "code": "const user = { nama: \"Dewi\", umur: 20 };\nuser.kota = \"Bandung\";\nconsole.log(Object.keys(user).length);"
  },
  {
    "id": "js-q-16",
    "trackId": "javascript",
    "level": 16,
    "tier": "menengah",
    "topic": "Destructuring",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "Eko undefined",
      "Eko 18",
      "undefined 18",
      "Error"
    ],
    "answerIndex": 1,
    "explanation": "`umur` tidak ada di object, jadi memakai nilai default.",
    "xp": 20,
    "code": "const { nama, umur = 18 } = { nama: \"Eko\" };\nconsole.log(nama, umur);"
  },
  {
    "id": "js-q-17",
    "trackId": "javascript",
    "level": 17,
    "tier": "menengah",
    "topic": "Spread Operator",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "`[1, 2, 3]`",
      "`[1, 2, 9, 3]`",
      "`[1, 2, 3, 9]`",
      "`[[1, 2], 3]`"
    ],
    "answerIndex": 0,
    "explanation": "spread menyalin isi `a` ke array baru; perubahan `a` setelahnya tidak memengaruhi `b`.",
    "xp": 20,
    "code": "const a = [1, 2];\nconst b = [...a, 3];\na.push(9);\nconsole.log(b);"
  },
  {
    "id": "js-q-18",
    "trackId": "javascript",
    "level": 18,
    "tier": "menengah",
    "topic": "Truthy & Falsy",
    "type": "KONSEP",
    "prompt": "Manakah nilai yang **falsy**?",
    "options": [
      "`\"0\"`",
      "`[]`",
      "`{}`",
      "`0`"
    ],
    "answerIndex": 3,
    "explanation": "nilai falsy: `false, 0, \"\", null, undefined, NaN`. String `\"0\"`, array & object kosong itu truthy.",
    "xp": 20
  },
  {
    "id": "js-q-19",
    "trackId": "javascript",
    "level": 19,
    "tier": "menengah",
    "topic": "Hoisting",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "5",
      "undefined",
      "ReferenceError",
      "null"
    ],
    "answerIndex": 1,
    "explanation": "deklarasi `var` diangkat (*hoisted*) tetapi nilainya belum di-*assign*. (Dengan `let` → ReferenceError.)",
    "xp": 20,
    "code": "console.log(x);\nvar x = 5;"
  },
  {
    "id": "js-q-20",
    "trackId": "javascript",
    "level": 20,
    "tier": "menengah",
    "topic": "DOM",
    "type": "KONSEP",
    "prompt": "Apa yang dilakukan kode ini?",
    "options": [
      "Membuat elemen baru bernama judul",
      "Mengubah teks elemen ber-id `judul` menjadi \"Halo\"",
      "Mengubah semua elemen class `judul`",
      "Menampilkan alert \"Halo\""
    ],
    "answerIndex": 1,
    "explanation": "`#` = selector id.",
    "xp": 20,
    "code": "document.querySelector(\"#judul\").textContent = \"Halo\";"
  },
  {
    "id": "js-q-21",
    "trackId": "javascript",
    "level": 21,
    "tier": "mahir",
    "topic": "Closure",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "1",
      "0",
      "3",
      "undefined"
    ],
    "answerIndex": 2,
    "explanation": "fungsi dalam \"mengingat\" variabel `c` milik scope luarnya.",
    "xp": 30,
    "code": "function counter() {\n  let c = 0;\n  return () => ++c;\n}\nconst hitung = counter();\nhitung();\nhitung();\nconsole.log(hitung());"
  },
  {
    "id": "js-q-22",
    "trackId": "javascript",
    "level": 22,
    "tier": "mahir",
    "topic": "var vs let dalam Loop",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "0 1 2",
      "3 3 3",
      "2 2 2",
      "undefined ×3"
    ],
    "answerIndex": 1,
    "explanation": "`var` hanya punya satu `i` (function scope); saat callback jalan, `i` sudah 3. Dengan `let` → 0 1 2.",
    "xp": 30,
    "code": "for (var i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 0);\n}"
  },
  {
    "id": "js-q-23",
    "trackId": "javascript",
    "level": 23,
    "tier": "mahir",
    "topic": "Class & Getter",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "6",
      "9",
      "function",
      "undefined"
    ],
    "answerIndex": 1,
    "explanation": "getter diakses seperti properti (tanpa `()`).",
    "xp": 30,
    "code": "class Persegi {\n  constructor(sisi) { this.sisi = sisi; }\n  get luas() { return this.sisi ** 2; }\n}\nconsole.log(new Persegi(3).luas);"
  },
  {
    "id": "js-q-24",
    "trackId": "javascript",
    "level": 24,
    "tier": "mahir",
    "topic": "Inheritance & super",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "Tom meong",
      "Tom bersuara",
      "Tom bersuara meong",
      "Error"
    ],
    "answerIndex": 2,
    "explanation": "`super.suara()` memanggil method milik parent.",
    "xp": 30,
    "code": "class Hewan {\n  constructor(n) { this.n = n; }\n  suara() { return `${this.n} bersuara`; }\n}\nclass Kucing extends Hewan {\n  suara() { return super.suara() + \" meong\"; }\n}\nconsole.log(new Kucing(\"Tom\").suara());"
  },
  {
    "id": "js-q-25",
    "trackId": "javascript",
    "level": 25,
    "tier": "mahir",
    "topic": "Event Loop",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "A B C D",
      "A D B C",
      "A D C B",
      "A C D B"
    ],
    "answerIndex": 2,
    "explanation": "kode sinkron dulu (A, D), lalu *microtask* (Promise → C), lalu *macrotask* (setTimeout → B).",
    "xp": 30,
    "code": "console.log(\"A\");\nsetTimeout(() => console.log(\"B\"), 0);\nPromise.resolve().then(() => console.log(\"C\"));\nconsole.log(\"D\");"
  },
  {
    "id": "js-q-26",
    "trackId": "javascript",
    "level": 26,
    "tier": "mahir",
    "topic": "Promise Chaining",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "5",
      "10",
      "Promise",
      "undefined"
    ],
    "answerIndex": 1,
    "explanation": "Jawaban yang tepat adalah B.",
    "xp": 30,
    "code": "new Promise(res => res(5))\n  .then(x => x * 2)\n  .then(x => console.log(x));"
  },
  {
    "id": "js-q-27",
    "trackId": "javascript",
    "level": 27,
    "tier": "mahir",
    "topic": "async/await",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "7",
      "undefined",
      "Sebuah Promise (yang resolve ke 7)",
      "Error"
    ],
    "answerIndex": 2,
    "explanation": "fungsi `async` selalu mengembalikan Promise. Untuk mendapat 7, gunakan `await f()` atau `.then()`.",
    "xp": 30,
    "code": "async function f() { return 7; }\nconsole.log(f());"
  },
  {
    "id": "js-q-28",
    "trackId": "javascript",
    "level": 28,
    "tier": "mahir",
    "topic": "Optional Chaining & Nullish",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "Anonim 10 0",
      "Error",
      "Anonim 10 10",
      "undefined 0 0"
    ],
    "answerIndex": 0,
    "explanation": "`?.` mencegah error pada null; `||` mengganti semua falsy, `??` hanya null/undefined.",
    "xp": 30,
    "code": "const u = { profil: null };\nconsole.log(u.profil?.nama ?? \"Anonim\", 0 || 10, 0 ?? 10);"
  },
  {
    "id": "js-q-29",
    "trackId": "javascript",
    "level": 29,
    "tier": "mahir",
    "topic": "Shallow Copy",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "1",
      "2",
      "undefined",
      "Error"
    ],
    "answerIndex": 1,
    "explanation": "spread hanya menyalin satu lapis; object di dalamnya tetap direferensikan bersama. Gunakan `structuredClone(a)` untuk deep copy.",
    "xp": 30,
    "code": "const a = { x: { y: 1 } };\nconst b = { ...a };\nb.x.y = 2;\nconsole.log(a.x.y);"
  },
  {
    "id": "js-q-30",
    "trackId": "javascript",
    "level": 30,
    "tier": "mahir",
    "topic": "Pola Higher-Order Function",
    "type": "KONSEP",
    "prompt": "Pola apa yang diimplementasikan fungsi `x`?",
    "options": [
      "Memoization",
      "Debounce",
      "Currying",
      "Throttle"
    ],
    "answerIndex": 1,
    "explanation": "debounce menunda eksekusi sampai pemicu berhenti selama `ms` (mis. untuk kolom pencarian).",
    "xp": 30,
    "code": "function x(fn, ms) {\n  let t;\n  return (...args) => {\n    clearTimeout(t);\n    t = setTimeout(() => fn(...args), ms);\n  };\n}"
  },
  {
    "id": "java-q-01",
    "trackId": "java",
    "level": 1,
    "tier": "pemula",
    "topic": "Struktur Program",
    "type": "KONSEP",
    "prompt": "Method yang menjadi titik awal program Java adalah…",
    "options": [
      "`public void start()`",
      "`public static void main(String[] args)`",
      "`static int main()`",
      "`void run(String args)`"
    ],
    "answerIndex": 1,
    "explanation": "Jawaban yang tepat adalah B.",
    "xp": 10
  },
  {
    "id": "java-q-02",
    "trackId": "java",
    "level": 2,
    "tier": "pemula",
    "topic": "print vs println",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "`A B C` (satu baris)",
      "`AB` lalu `C` di baris baru",
      "`A`, `B`, `C` masing-masing satu baris",
      "`ABC`"
    ],
    "answerIndex": 1,
    "explanation": "`println` menambahkan baris baru setelah mencetak.",
    "xp": 10,
    "code": "System.out.print(\"A\");\nSystem.out.println(\"B\");\nSystem.out.print(\"C\");"
  },
  {
    "id": "java-q-03",
    "trackId": "java",
    "level": 3,
    "tier": "pemula",
    "topic": "Tipe Data",
    "type": "KONSEP",
    "prompt": "Tipe data yang tepat untuk menyimpan harga `15.5` adalah…",
    "options": [
      "`int`",
      "`char`",
      "`double`",
      "`boolean`"
    ],
    "answerIndex": 2,
    "explanation": "Jawaban yang tepat adalah C.",
    "xp": 10
  },
  {
    "id": "java-q-04",
    "trackId": "java",
    "level": 4,
    "tier": "pemula",
    "topic": "Pembagian Integer",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "3.5",
      "3",
      "4",
      "3.0"
    ],
    "answerIndex": 1,
    "explanation": "int dibagi int menghasilkan int (desimal dibuang).",
    "xp": 10,
    "code": "int a = 7, b = 2;\nSystem.out.println(a / b);"
  },
  {
    "id": "java-q-05",
    "trackId": "java",
    "level": 5,
    "tier": "pemula",
    "topic": "Casting",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "3",
      "3.5",
      "3.0",
      "Error"
    ],
    "answerIndex": 1,
    "explanation": "7 diubah menjadi double dulu, sehingga pembagiannya desimal.",
    "xp": 10,
    "code": "System.out.println((double) 7 / 2);"
  },
  {
    "id": "java-q-06",
    "trackId": "java",
    "level": 6,
    "tier": "pemula",
    "topic": "Penggabungan String",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "15",
      "12345",
      "3345",
      "339"
    ],
    "answerIndex": 2,
    "explanation": "dievaluasi kiri ke kanan: 1+2=3 → \"33\" → \"334\" → \"3345\".",
    "xp": 10,
    "code": "System.out.println(1 + 2 + \"3\" + 4 + 5);"
  },
  {
    "id": "java-q-07",
    "trackId": "java",
    "level": 7,
    "tier": "pemula",
    "topic": "Operator Logika",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "true",
      "false",
      "1",
      "Error"
    ],
    "answerIndex": 0,
    "explanation": "`!(true)` = false; false `||` true = true.",
    "xp": 10,
    "code": "System.out.println(!(5 > 3) || (2 == 2));"
  },
  {
    "id": "java-q-08",
    "trackId": "java",
    "level": 8,
    "tier": "pemula",
    "topic": "switch",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "Senin",
      "Rabu",
      "Lainnya",
      "Rabu Lainnya"
    ],
    "answerIndex": 1,
    "explanation": "Jawaban yang tepat adalah B.",
    "xp": 10,
    "code": "int hari = 3;\nswitch (hari) {\n    case 1: System.out.println(\"Senin\"); break;\n    case 2: System.out.println(\"Selasa\"); break;\n    case 3: System.out.println(\"Rabu\"); break;\n    default: System.out.println(\"Lainnya\");\n}"
  },
  {
    "id": "java-q-09",
    "trackId": "java",
    "level": 9,
    "tier": "pemula",
    "topic": "for Loop",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "10",
      "15",
      "5",
      "14"
    ],
    "answerIndex": 1,
    "explanation": "1+2+3+4+5 = 15.",
    "xp": 10,
    "code": "int total = 0;\nfor (int i = 1; i <= 5; i++) total += i;\nSystem.out.println(total);"
  },
  {
    "id": "java-q-10",
    "trackId": "java",
    "level": 10,
    "tier": "pemula",
    "topic": "do-while",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "Tidak mencetak apa pun",
      "Mencetak 10 satu kali",
      "Mencetak 10 sampai 4",
      "Loop tak berhenti"
    ],
    "answerIndex": 1,
    "explanation": "`do-while` selalu dijalankan minimal sekali sebelum kondisi dicek.",
    "xp": 10,
    "code": "int i = 10;\ndo {\n    System.out.println(i);\n    i++;\n} while (i < 5);"
  },
  {
    "id": "java-q-11",
    "trackId": "java",
    "level": 11,
    "tier": "menengah",
    "topic": "Array",
    "type": "DEBUG",
    "prompt": "Apa yang terjadi atau apa masalah pada kode berikut?",
    "options": [
      "15",
      "0",
      "ArrayIndexOutOfBoundsException",
      "null"
    ],
    "answerIndex": 2,
    "explanation": "panjang array 3, indeks valid hanya 0–2.",
    "xp": 20,
    "code": "int[] a = {4, 8, 15};\nSystem.out.println(a[3]);"
  },
  {
    "id": "java-q-12",
    "trackId": "java",
    "level": 12,
    "tier": "menengah",
    "topic": "Enhanced for",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "6",
      "12",
      "3",
      "246"
    ],
    "answerIndex": 1,
    "explanation": "Jawaban yang tepat adalah B.",
    "xp": 20,
    "code": "int[] nilai = {2, 4, 6};\nint sum = 0;\nfor (int n : nilai) sum += n;\nSystem.out.println(sum);"
  },
  {
    "id": "java-q-13",
    "trackId": "java",
    "level": 13,
    "tier": "menengah",
    "topic": "Membandingkan String",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "true true",
      "false true",
      "true false",
      "false false"
    ],
    "answerIndex": 1,
    "explanation": "`==` membandingkan referensi objek, `.equals()` membandingkan isi.",
    "xp": 20,
    "code": "String s1 = new String(\"hi\");\nString s2 = new String(\"hi\");\nSystem.out.println((s1 == s2) + \" \" + s1.equals(s2));"
  },
  {
    "id": "java-q-14",
    "trackId": "java",
    "level": 14,
    "tier": "menengah",
    "topic": "Method String",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "Code d",
      "Coded e",
      "Code e",
      "Cod e"
    ],
    "answerIndex": 0,
    "explanation": "`substring(0,4)` = indeks 0–3 → \"Code\"; `charAt(4)` = 'd'.",
    "xp": 20,
    "code": "String s = \"Codedex\";\nSystem.out.println(s.substring(0, 4) + \" \" + s.charAt(4));"
  },
  {
    "id": "java-q-15",
    "trackId": "java",
    "level": 15,
    "tier": "menengah",
    "topic": "Method Overloading",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "5 5",
      "5.0 5.0",
      "5 5.0",
      "Error"
    ],
    "answerIndex": 2,
    "explanation": "Java memilih method sesuai tipe argumen.",
    "xp": 20,
    "code": "static int tambah(int a, int b) { return a + b; }\nstatic double tambah(double a, double b) { return a + b; }\n// ...\nSystem.out.println(tambah(2, 3) + \" \" + tambah(2.0, 3));"
  },
  {
    "id": "java-q-16",
    "trackId": "java",
    "level": 16,
    "tier": "menengah",
    "topic": "Class & Constructor",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "Mobil",
      "merk",
      "Toyota",
      "null"
    ],
    "answerIndex": 2,
    "explanation": "Jawaban yang tepat adalah C.",
    "xp": 20,
    "code": "class Mobil {\n    String merk;\n    Mobil(String m) { merk = m; }\n}\n// ...\nSystem.out.println(new Mobil(\"Toyota\").merk);"
  },
  {
    "id": "java-q-17",
    "trackId": "java",
    "level": 17,
    "tier": "menengah",
    "topic": "Encapsulation",
    "type": "KONSEP",
    "prompt": "Access modifier yang membuat atribut **hanya** bisa diakses dari dalam class itu sendiri adalah…",
    "options": [
      "`public`",
      "`protected`",
      "`private`",
      "(tanpa modifier)"
    ],
    "answerIndex": 2,
    "explanation": "akses dari luar dilakukan lewat *getter/setter*.",
    "xp": 20
  },
  {
    "id": "java-q-18",
    "trackId": "java",
    "level": 18,
    "tier": "menengah",
    "topic": "Fall-through switch",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "A",
      "AB",
      "ABC",
      "B"
    ],
    "answerIndex": 1,
    "explanation": "tanpa `break`, eksekusi \"jatuh\" ke case berikutnya sampai bertemu `break`.",
    "xp": 20,
    "code": "int x = 1;\nswitch (x) {\n    case 1: System.out.print(\"A\");\n    case 2: System.out.print(\"B\"); break;\n    case 3: System.out.print(\"C\");\n}"
  },
  {
    "id": "java-q-19",
    "trackId": "java",
    "level": 19,
    "tier": "menengah",
    "topic": "ArrayList",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "[A, B, C]",
      "[C, A, B]",
      "[A, C, B]",
      "[A, C]"
    ],
    "answerIndex": 2,
    "explanation": "`add(1, \"C\")` menyisipkan di indeks 1 dan menggeser elemen lain.",
    "xp": 20,
    "code": "ArrayList<String> list = new ArrayList<>();\nlist.add(\"A\");\nlist.add(\"B\");\nlist.add(1, \"C\");\nSystem.out.println(list);"
  },
  {
    "id": "java-q-20",
    "trackId": "java",
    "level": 20,
    "tier": "menengah",
    "topic": "Exception Handling",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "X Selesai",
      "Error Selesai",
      "X Error Selesai",
      "Error"
    ],
    "answerIndex": 1,
    "explanation": "baris setelah exception tidak dijalankan; `finally` selalu jalan.",
    "xp": 20,
    "code": "try {\n    int[] a = new int[2];\n    a[5] = 1;\n    System.out.print(\"X \");\n} catch (ArrayIndexOutOfBoundsException e) {\n    System.out.print(\"Error \");\n} finally {\n    System.out.print(\"Selesai\");\n}"
  },
  {
    "id": "java-q-21",
    "trackId": "java",
    "level": 21,
    "tier": "mahir",
    "topic": "Polymorphism",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "...",
      "Meong",
      "Error kompilasi",
      "null"
    ],
    "answerIndex": 1,
    "explanation": "method yang dipanggil ditentukan oleh tipe **objek aslinya** saat runtime (dynamic dispatch).",
    "xp": 30,
    "code": "class Hewan { String suara() { return \"...\"; } }\nclass Kucing extends Hewan {\n    @Override String suara() { return \"Meong\"; }\n}\n// ...\nHewan h = new Kucing();\nSystem.out.println(h.suara());"
  },
  {
    "id": "java-q-22",
    "trackId": "java",
    "level": 22,
    "tier": "mahir",
    "topic": "Interface vs Abstract Class",
    "type": "KONSEP",
    "prompt": "Pernyataan yang **benar** adalah…",
    "options": [
      "Class bisa `extends` lebih dari satu abstract class",
      "Interface bisa dibuat objeknya dengan `new`",
      "Class bisa `implements` lebih dari satu interface",
      "Abstract class tidak boleh punya method biasa"
    ],
    "answerIndex": 2,
    "explanation": "Java mendukung banyak interface, tapi hanya satu superclass.",
    "xp": 30
  },
  {
    "id": "java-q-23",
    "trackId": "java",
    "level": 23,
    "tier": "mahir",
    "topic": "static",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "0",
      "1",
      "3",
      "Error"
    ],
    "answerIndex": 2,
    "explanation": "atribut `static` dimiliki class, dibagi oleh semua objek.",
    "xp": 30,
    "code": "class Counter {\n    static int total = 0;\n    Counter() { total++; }\n}\n// ...\nnew Counter(); new Counter(); new Counter();\nSystem.out.println(Counter.total);"
  },
  {
    "id": "java-q-24",
    "trackId": "java",
    "level": 24,
    "tier": "mahir",
    "topic": "HashMap",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "3 1",
      "2 3",
      "3 3",
      "2 1"
    ],
    "answerIndex": 1,
    "explanation": "key unik; `put` dengan key yang sama menimpa nilai lama.",
    "xp": 30,
    "code": "HashMap<String, Integer> map = new HashMap<>();\nmap.put(\"a\", 1);\nmap.put(\"b\", 2);\nmap.put(\"a\", 3);\nSystem.out.println(map.size() + \" \" + map.get(\"a\"));"
  },
  {
    "id": "java-q-25",
    "trackId": "java",
    "level": 25,
    "tier": "mahir",
    "topic": "Generics",
    "type": "DEBUG",
    "prompt": "Deklarasi mana yang **valid**?",
    "options": [
      "`List<int> a = new ArrayList<>();`",
      "`List<Integer> a = new ArrayList<>();`",
      "`List<integer> a = new List<>();`",
      "`ArrayList a<Integer> = new ArrayList();`"
    ],
    "answerIndex": 1,
    "explanation": "generics hanya menerima tipe objek (wrapper `Integer`), bukan primitif `int`.",
    "xp": 30
  },
  {
    "id": "java-q-26",
    "trackId": "java",
    "level": 26,
    "tier": "mahir",
    "topic": "Lambda & Stream",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "15",
      "35",
      "9",
      "55"
    ],
    "answerIndex": 1,
    "explanation": "ganjil: 1, 3, 5 → kuadrat 1, 9, 25 → jumlah 35.",
    "xp": 30,
    "code": "int hasil = List.of(1, 2, 3, 4, 5).stream()\n    .filter(n -> n % 2 == 1)\n    .map(n -> n * n)\n    .reduce(0, Integer::sum);\nSystem.out.println(hasil);"
  },
  {
    "id": "java-q-27",
    "trackId": "java",
    "level": 27,
    "tier": "mahir",
    "topic": "Integer Caching",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "true true",
      "false false",
      "true false",
      "false true"
    ],
    "answerIndex": 2,
    "explanation": "Java meng-*cache* objek Integer −128 s/d 127. Pelajaran: selalu bandingkan objek dengan `.equals()`.",
    "xp": 30,
    "code": "Integer a = 127, b = 127;\nInteger c = 128, d = 128;\nSystem.out.println((a == b) + \" \" + (c == d));"
  },
  {
    "id": "java-q-28",
    "trackId": "java",
    "level": 28,
    "tier": "mahir",
    "topic": "StringBuilder",
    "type": "KONSEP",
    "prompt": "Mengapa `StringBuilder` lebih baik dari `String +=` di dalam loop besar?",
    "options": [
      "StringBuilder lebih mudah dibaca",
      "String bersifat immutable, sehingga setiap `+=` membuat objek baru (boros memori & lambat)",
      "String tidak bisa digabung di loop",
      "StringBuilder otomatis multithread"
    ],
    "answerIndex": 1,
    "explanation": "Jawaban yang tepat adalah B.",
    "xp": 30
  },
  {
    "id": "java-q-29",
    "trackId": "java",
    "level": 29,
    "tier": "mahir",
    "topic": "Rekursi",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "5",
      "8",
      "13",
      "6"
    ],
    "answerIndex": 1,
    "explanation": "0, 1, 1, 2, 3, 5, **8**.",
    "xp": 30,
    "code": "static int fib(int n) {\n    if (n <= 1) return n;\n    return fib(n - 1) + fib(n - 2);\n}\n// ...\nSystem.out.println(fib(6));"
  },
  {
    "id": "java-q-30",
    "trackId": "java",
    "level": 30,
    "tier": "mahir",
    "topic": "Concurrency",
    "type": "KONSEP",
    "prompt": "Apa fungsi keyword `synchronized` pada method?",
    "options": [
      "Membuat method berjalan lebih cepat",
      "Menjalankan method di thread baru",
      "Memastikan hanya satu thread yang mengeksekusi method pada objek yang sama di satu waktu, mencegah *race condition*",
      "Membuat method tidak bisa di-override"
    ],
    "answerIndex": 2,
    "explanation": "Jawaban yang tepat adalah C.",
    "xp": 30
  },
  {
    "id": "cpp-q-01",
    "trackId": "cpp",
    "level": 1,
    "tier": "pemula",
    "topic": "Header",
    "type": "KONSEP",
    "prompt": "Header yang diperlukan untuk memakai `cout` dan `cin` adalah…",
    "options": [
      "`<stdio>`",
      "`<iostream>`",
      "`<string>`",
      "`<conio>`"
    ],
    "answerIndex": 1,
    "explanation": "Jawaban yang tepat adalah B.",
    "xp": 10
  },
  {
    "id": "cpp-q-02",
    "trackId": "cpp",
    "level": 2,
    "tier": "pemula",
    "topic": "cout",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "A12B",
      "A3B",
      "A 3 B",
      "Error"
    ],
    "answerIndex": 1,
    "explanation": "ekspresi `1 + 2` dihitung dulu.",
    "xp": 10,
    "code": "cout << \"A\" << 1 + 2 << \"B\";"
  },
  {
    "id": "cpp-q-03",
    "trackId": "cpp",
    "level": 3,
    "tier": "pemula",
    "topic": "Operator Penugasan",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "20",
      "25",
      "30",
      "15"
    ],
    "answerIndex": 2,
    "explanation": "(10 + 5) × 2 = 30.",
    "xp": 10,
    "code": "int x = 10;\nx += 5;\nx *= 2;\ncout << x;"
  },
  {
    "id": "cpp-q-04",
    "trackId": "cpp",
    "level": 4,
    "tier": "pemula",
    "topic": "Pembagian & Modulo",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "3.75 3",
      "3 3",
      "4 3",
      "3 4"
    ],
    "answerIndex": 1,
    "explanation": "Jawaban yang tepat adalah B.",
    "xp": 10,
    "code": "cout << 15 / 4 << \" \" << 15 % 4;"
  },
  {
    "id": "cpp-q-05",
    "trackId": "cpp",
    "level": 5,
    "tier": "pemula",
    "topic": "Input",
    "type": "ISI",
    "prompt": "Lengkapi agar program membaca umur dari keyboard: `cin ____ umur;`",
    "options": [
      "`<<`",
      "`>>`",
      "`=`",
      "`->`"
    ],
    "answerIndex": 1,
    "explanation": "`>>` (ekstraksi) untuk input, `<<` (insersi) untuk output.",
    "xp": 10
  },
  {
    "id": "cpp-q-06",
    "trackId": "cpp",
    "level": 6,
    "tier": "pemula",
    "topic": "char",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "A",
      "B",
      "66",
      "Error"
    ],
    "answerIndex": 1,
    "explanation": "char menyimpan kode ASCII; 'A' + 1 = 'B'.",
    "xp": 10,
    "code": "char c = 'A';\nc++;\ncout << c;"
  },
  {
    "id": "cpp-q-07",
    "trackId": "cpp",
    "level": 7,
    "tier": "pemula",
    "topic": "Logika",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "X",
      "Y",
      "Z",
      "XY"
    ],
    "answerIndex": 1,
    "explanation": "`&&` false, `||` true.",
    "xp": 10,
    "code": "int a = 5, b = 10;\nif (a > 3 && b < 5) cout << \"X\";\nelse if (a > 3 || b < 5) cout << \"Y\";\nelse cout << \"Z\";"
  },
  {
    "id": "cpp-q-08",
    "trackId": "cpp",
    "level": 8,
    "tier": "pemula",
    "topic": "for Loop",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "10 7 4 1",
      "10 7 4",
      "9 6 3",
      "10 7 4 1 -2"
    ],
    "answerIndex": 0,
    "explanation": "Jawaban yang tepat adalah A.",
    "xp": 10,
    "code": "for (int i = 10; i > 0; i -= 3) cout << i << \" \";"
  },
  {
    "id": "cpp-q-09",
    "trackId": "cpp",
    "level": 9,
    "tier": "pemula",
    "topic": "while & break",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "3",
      "4",
      "5",
      "Loop tak berhenti"
    ],
    "answerIndex": 1,
    "explanation": "Jawaban yang tepat adalah B.",
    "xp": 10,
    "code": "int i = 0;\nwhile (true) {\n    if (i == 4) break;\n    i++;\n}\ncout << i;"
  },
  {
    "id": "cpp-q-10",
    "trackId": "cpp",
    "level": 10,
    "tier": "pemula",
    "topic": "Pass by Value",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "100",
      "5",
      "0",
      "Error"
    ],
    "answerIndex": 1,
    "explanation": "fungsi menerima **salinan** nilai `a`.",
    "xp": 10,
    "code": "void ubah(int x) { x = 100; }\nint main() {\n    int a = 5;\n    ubah(a);\n    cout << a;\n}"
  },
  {
    "id": "cpp-q-11",
    "trackId": "cpp",
    "level": 11,
    "tier": "menengah",
    "topic": "Pass by Reference",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "5",
      "100",
      "Alamat memori",
      "Error"
    ],
    "answerIndex": 1,
    "explanation": "`&` membuat parameter menjadi alias dari variabel aslinya.",
    "xp": 20,
    "code": "void ubah(int &x) { x = 100; }\n// ...\nint a = 5;\nubah(a);\ncout << a;"
  },
  {
    "id": "cpp-q-12",
    "trackId": "cpp",
    "level": 12,
    "tier": "menengah",
    "topic": "Array",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "2",
      "Nilai acak",
      "0",
      "Error"
    ],
    "answerIndex": 2,
    "explanation": "elemen yang tidak diinisialisasi dalam *initializer list* diisi 0.",
    "xp": 20,
    "code": "int a[5] = {1, 2};\ncout << a[3];"
  },
  {
    "id": "cpp-q-13",
    "trackId": "cpp",
    "level": 13,
    "tier": "menengah",
    "topic": "string",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "4",
      "7",
      "8",
      "3"
    ],
    "answerIndex": 1,
    "explanation": "Jawaban yang tepat adalah B.",
    "xp": 20,
    "code": "string s = \"Code\";\ns += \"dex\";\ncout << s.length();"
  },
  {
    "id": "cpp-q-14",
    "trackId": "cpp",
    "level": 14,
    "tier": "menengah",
    "topic": "vector",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "4",
      "3",
      "2",
      "5"
    ],
    "answerIndex": 1,
    "explanation": "Jawaban yang tepat adalah B.",
    "xp": 20,
    "code": "vector<int> v = {1, 2, 3};\nv.push_back(4);\nv.pop_back();\ncout << v.size();"
  },
  {
    "id": "cpp-q-15",
    "trackId": "cpp",
    "level": 15,
    "tier": "menengah",
    "topic": "Range-based for",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "1 2 3",
      "2 4 6",
      "1 4 9",
      "Error"
    ],
    "answerIndex": 1,
    "explanation": "`auto &` mengubah elemen asli. Tanpa `&` hanya salinan yang berubah.",
    "xp": 20,
    "code": "vector<int> v = {1, 2, 3};\nfor (auto &x : v) x *= 2;\nfor (auto x : v) cout << x << \" \";"
  },
  {
    "id": "cpp-q-16",
    "trackId": "cpp",
    "level": 16,
    "tier": "menengah",
    "topic": "Pointer",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "10",
      "20",
      "Alamat a",
      "Error"
    ],
    "answerIndex": 1,
    "explanation": "`*p` mengakses nilai di alamat yang ditunjuk `p`.",
    "xp": 20,
    "code": "int a = 10;\nint* p = &a;\n*p = 20;\ncout << a;"
  },
  {
    "id": "cpp-q-17",
    "trackId": "cpp",
    "level": 17,
    "tier": "menengah",
    "topic": "Aritmetika Pointer",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "12",
      "20",
      "30",
      "Alamat memori"
    ],
    "answerIndex": 2,
    "explanation": "`p + 2` menunjuk elemen indeks ke-2.",
    "xp": 20,
    "code": "int arr[] = {10, 20, 30};\nint* p = arr;\ncout << *(p + 2);"
  },
  {
    "id": "cpp-q-18",
    "trackId": "cpp",
    "level": 18,
    "tier": "menengah",
    "topic": "struct",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "7",
      "12",
      "34",
      "Error"
    ],
    "answerIndex": 1,
    "explanation": "Jawaban yang tepat adalah B.",
    "xp": 20,
    "code": "struct Titik { int x, y; };\nTitik t{3, 4};\ncout << t.x * t.y;"
  },
  {
    "id": "cpp-q-19",
    "trackId": "cpp",
    "level": 19,
    "tier": "menengah",
    "topic": "Access Default",
    "type": "KONSEP",
    "prompt": "Apa perbedaan default access antara `class` dan `struct` di C++?",
    "options": [
      "Tidak ada perbedaan",
      "`class` default **private**, `struct` default **public**",
      "`class` default public, `struct` default private",
      "`struct` tidak boleh punya method"
    ],
    "answerIndex": 1,
    "explanation": "Jawaban yang tepat adalah B.",
    "xp": 20
  },
  {
    "id": "cpp-q-20",
    "trackId": "cpp",
    "level": 20,
    "tier": "menengah",
    "topic": "Constructor",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "10",
      "25",
      "5",
      "Error"
    ],
    "answerIndex": 1,
    "explanation": "`: s(v)` adalah *member initializer list*.",
    "xp": 20,
    "code": "class Kotak {\npublic:\n    int s;\n    Kotak(int v) : s(v) {}\n    int luas() { return s * s; }\n};\n// ...\nKotak k(5);\ncout << k.luas();"
  },
  {
    "id": "cpp-q-21",
    "trackId": "cpp",
    "level": 21,
    "tier": "mahir",
    "topic": "Virtual Function",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "Base",
      "Derived",
      "BaseDerived",
      "Error"
    ],
    "answerIndex": 0,
    "explanation": "tanpa `virtual`, fungsi dipilih berdasarkan tipe pointer (static binding). Tambahkan `virtual` agar hasilnya \"Derived\".",
    "xp": 30,
    "code": "class Base { public: void info() { cout << \"Base\"; } };\nclass Derived : public Base { public: void info() { cout << \"Derived\"; } };\n// ...\nBase* b = new Derived();\nb->info();"
  },
  {
    "id": "cpp-q-22",
    "trackId": "cpp",
    "level": 22,
    "tier": "mahir",
    "topic": "Abstract Class",
    "type": "KONSEP",
    "prompt": "Sebuah class menjadi *abstract* (tidak bisa dibuat objeknya) jika…",
    "options": [
      "Memiliki constructor private",
      "Memiliki minimal satu *pure virtual function* (`virtual void f() = 0;`)",
      "Memakai keyword `abstract`",
      "Tidak punya atribut"
    ],
    "answerIndex": 1,
    "explanation": "Jawaban yang tepat adalah B.",
    "xp": 30
  },
  {
    "id": "cpp-q-23",
    "trackId": "cpp",
    "level": 23,
    "tier": "mahir",
    "topic": "Manajemen Memori",
    "type": "DEBUG",
    "prompt": "Cara yang **benar** membebaskan memori di atas adalah…",
    "options": [
      "`delete p;`",
      "`delete[] p;`",
      "`free(p);`",
      "Tidak perlu, otomatis"
    ],
    "answerIndex": 1,
    "explanation": "memori dari `new[]` harus dibebaskan dengan `delete[]`; jika tidak → *memory leak*.",
    "xp": 30,
    "code": "int* p = new int[100];\n// ... dipakai ..."
  },
  {
    "id": "cpp-q-24",
    "trackId": "cpp",
    "level": 24,
    "tier": "mahir",
    "topic": "Smart Pointer",
    "type": "DEBUG",
    "prompt": "Apa yang terjadi atau apa masalah pada kode berikut?",
    "options": [
      "Baris X error kompilasi",
      "Baris Y error kompilasi",
      "Keduanya valid",
      "Keduanya error"
    ],
    "answerIndex": 0,
    "explanation": "`unique_ptr` tidak bisa disalin, hanya dipindahkan dengan `std::move`.",
    "xp": 30,
    "code": "unique_ptr<int> a = make_unique<int>(5);\nunique_ptr<int> b = a;            // baris X\nunique_ptr<int> c = move(a);      // baris Y"
  },
  {
    "id": "cpp-q-25",
    "trackId": "cpp",
    "level": 25,
    "tier": "mahir",
    "topic": "Template",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "7 z",
      "7 a",
      "3 z",
      "Error"
    ],
    "answerIndex": 0,
    "explanation": "satu template bekerja untuk berbagai tipe.",
    "xp": 30,
    "code": "template <typename T>\nT maks(T a, T b) { return a > b ? a : b; }\n// ...\ncout << maks(3, 7) << \" \" << maks('a', 'z');"
  },
  {
    "id": "cpp-q-26",
    "trackId": "cpp",
    "level": 26,
    "tier": "mahir",
    "topic": "std::map",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "bac",
      "abc",
      "cba",
      "Acak"
    ],
    "answerIndex": 1,
    "explanation": "`std::map` menyimpan key secara terurut (red-black tree).",
    "xp": 30,
    "code": "map<string, int> m;\nm[\"b\"] = 2; m[\"a\"] = 1; m[\"c\"] = 3;\nfor (auto& [k, v] : m) cout << k;"
  },
  {
    "id": "cpp-q-27",
    "trackId": "cpp",
    "level": 27,
    "tier": "mahir",
    "topic": "Lambda & sort",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "1 2 5 8",
      "8 5 2 1",
      "5 2 8 1",
      "Error"
    ],
    "answerIndex": 1,
    "explanation": "comparator `a > b` → urutan menurun.",
    "xp": 30,
    "code": "vector<int> v = {5, 2, 8, 1};\nsort(v.begin(), v.end(), [](int a, int b) { return a > b; });\nfor (int x : v) cout << x << \" \";"
  },
  {
    "id": "cpp-q-28",
    "trackId": "cpp",
    "level": 28,
    "tier": "mahir",
    "topic": "Operator Overloading",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "4,6",
      "3,7",
      "1,2",
      "Error"
    ],
    "answerIndex": 0,
    "explanation": "Jawaban yang tepat adalah A.",
    "xp": 30,
    "code": "struct Vec {\n    int x, y;\n    Vec operator+(const Vec& o) const { return {x + o.x, y + o.y}; }\n};\n// ...\nVec a{1, 2}, b{3, 4};\nVec c = a + b;\ncout << c.x << \",\" << c.y;"
  },
  {
    "id": "cpp-q-29",
    "trackId": "cpp",
    "level": 29,
    "tier": "mahir",
    "topic": "Dangling Reference",
    "type": "DEBUG",
    "prompt": "Apa masalah fungsi ini?",
    "options": [
      "Tidak ada masalah",
      "Mengembalikan referensi ke variabel lokal yang sudah hancur → *undefined behavior*",
      "Harus `return &x;`",
      "Error karena int tidak bisa jadi referensi"
    ],
    "answerIndex": 1,
    "explanation": "kembalikan dengan nilai (`int ambil()`) saja.",
    "xp": 30,
    "code": "int& ambil() {\n    int x = 10;\n    return x;\n}"
  },
  {
    "id": "cpp-q-30",
    "trackId": "cpp",
    "level": 30,
    "tier": "mahir",
    "topic": "Kompleksitas STL",
    "type": "KONSEP",
    "prompt": "Kompleksitas pencarian rata-rata pada `std::map` dan `std::unordered_map` berturut-turut adalah…",
    "options": [
      "O(1) dan O(log n)",
      "O(log n) dan O(1)",
      "O(n) dan O(1)",
      "O(log n) dan O(log n)"
    ],
    "answerIndex": 1,
    "explanation": "`map` berbasis pohon terurut, `unordered_map` berbasis hash table.",
    "xp": 30
  },
  {
    "id": "sql-q-01",
    "trackId": "sql",
    "level": 1,
    "tier": "pemula",
    "topic": "SELECT",
    "type": "KONSEP",
    "prompt": "`SELECT * FROM siswa;` artinya…",
    "options": [
      "Menghapus semua data siswa",
      "Menampilkan semua kolom dan semua baris tabel siswa",
      "Menghitung jumlah siswa",
      "Menampilkan kolom pertama saja"
    ],
    "answerIndex": 1,
    "explanation": "Jawaban yang tepat adalah B.",
    "xp": 10
  },
  {
    "id": "sql-q-02",
    "trackId": "sql",
    "level": 2,
    "tier": "pemula",
    "topic": "WHERE",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "Andi",
      "Andi, Citra",
      "Citra",
      "Budi, Eka"
    ],
    "answerIndex": 1,
    "explanation": "Jawaban yang tepat adalah B.",
    "xp": 10,
    "code": "SELECT nama FROM siswa WHERE kota = 'Jakarta';"
  },
  {
    "id": "sql-q-03",
    "trackId": "sql",
    "level": 3,
    "tier": "pemula",
    "topic": "Operator Perbandingan",
    "type": "OUTPUT",
    "prompt": "Berapa baris yang dihasilkan?",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answerIndex": 1,
    "explanation": "Andi (85) dan Citra (92).",
    "xp": 10,
    "code": "SELECT nama FROM siswa WHERE nilai > 80;"
  },
  {
    "id": "sql-q-04",
    "trackId": "sql",
    "level": 4,
    "tier": "pemula",
    "topic": "AND",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "Budi",
      "Eka",
      "Budi, Eka",
      "Tidak ada"
    ],
    "answerIndex": 2,
    "explanation": "Jawaban yang tepat adalah C.",
    "xp": 10,
    "code": "SELECT nama FROM siswa WHERE kota = 'Bandung' AND umur = 16;"
  },
  {
    "id": "sql-q-05",
    "trackId": "sql",
    "level": 5,
    "tier": "pemula",
    "topic": "ORDER BY & LIMIT",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "Andi",
      "Citra",
      "Dewi",
      "Eka"
    ],
    "answerIndex": 1,
    "explanation": "nilai tertinggi 92. (Di MySQL/SQLite, NULL dianggap terkecil sehingga berada di akhir urutan DESC.)",
    "xp": 10,
    "code": "SELECT nama FROM siswa ORDER BY nilai DESC LIMIT 1;"
  },
  {
    "id": "sql-q-06",
    "trackId": "sql",
    "level": 6,
    "tier": "pemula",
    "topic": "DISTINCT",
    "type": "OUTPUT",
    "prompt": "Berapa baris hasilnya?",
    "options": [
      "5",
      "3",
      "2",
      "1"
    ],
    "answerIndex": 1,
    "explanation": "Jakarta, Bandung, Surabaya.",
    "xp": 10,
    "code": "SELECT DISTINCT kota FROM siswa;"
  },
  {
    "id": "sql-q-07",
    "trackId": "sql",
    "level": 7,
    "tier": "pemula",
    "topic": "LIKE",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "Andi, Budi",
      "Dewi",
      "Andi, Dewi",
      "Tidak ada"
    ],
    "answerIndex": 1,
    "explanation": "`'D%'` = diawali huruf D.",
    "xp": 10,
    "code": "SELECT nama FROM siswa WHERE nama LIKE 'D%';"
  },
  {
    "id": "sql-q-08",
    "trackId": "sql",
    "level": 8,
    "tier": "pemula",
    "topic": "BETWEEN",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answerIndex": 2,
    "explanation": "`BETWEEN` inklusif: Andi, Budi, Citra, Eka.",
    "xp": 10,
    "code": "SELECT COUNT(*) FROM siswa WHERE umur BETWEEN 15 AND 16;"
  },
  {
    "id": "sql-q-09",
    "trackId": "sql",
    "level": 9,
    "tier": "pemula",
    "topic": "INSERT",
    "type": "KONSEP",
    "prompt": "Perintah yang benar untuk menambah siswa baru adalah…",
    "options": [
      "`ADD INTO siswa VALUES (6, 'Fajar', 15, 'Medan', 80);`",
      "`INSERT INTO siswa (id, nama, umur, kota, nilai) VALUES (6, 'Fajar', 15, 'Medan', 80);`",
      "`INSERT siswa = (6, 'Fajar', 15, 'Medan', 80);`",
      "`UPDATE siswa ADD (6, 'Fajar', 15, 'Medan', 80);`"
    ],
    "answerIndex": 1,
    "explanation": "Jawaban yang tepat adalah B.",
    "xp": 10
  },
  {
    "id": "sql-q-10",
    "trackId": "sql",
    "level": 10,
    "tier": "pemula",
    "topic": "Bahaya UPDATE",
    "type": "DEBUG",
    "prompt": "Apa yang terjadi?",
    "options": [
      "Hanya baris pertama berubah",
      "Error karena tidak ada WHERE",
      "**Semua** siswa nilainya menjadi 100",
      "Hanya nilai NULL yang berubah"
    ],
    "answerIndex": 2,
    "explanation": "selalu gunakan `WHERE` pada `UPDATE`/`DELETE`!",
    "xp": 10,
    "code": "UPDATE siswa SET nilai = 100;"
  },
  {
    "id": "sql-q-11",
    "trackId": "sql",
    "level": 11,
    "tier": "menengah",
    "topic": "NULL",
    "type": "DEBUG",
    "prompt": "Query ini menghasilkan 0 baris. Perbaikannya adalah…",
    "options": [
      "`WHERE nilai == NULL`",
      "`WHERE nilai IS NULL`",
      "`WHERE nilai = 'NULL'`",
      "`WHERE NULL(nilai)`"
    ],
    "answerIndex": 1,
    "explanation": "NULL tidak bisa dibandingkan dengan `=`; hasilnya Eka.",
    "xp": 20,
    "code": "SELECT nama FROM siswa WHERE nilai = NULL;"
  },
  {
    "id": "sql-q-12",
    "trackId": "sql",
    "level": 12,
    "tier": "menengah",
    "topic": "COUNT",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "5 5",
      "5 4",
      "4 4",
      "4 5"
    ],
    "answerIndex": 1,
    "explanation": "`COUNT(kolom)` tidak menghitung NULL.",
    "xp": 20,
    "code": "SELECT COUNT(*), COUNT(nilai) FROM siswa;"
  },
  {
    "id": "sql-q-13",
    "trackId": "sql",
    "level": 13,
    "tier": "menengah",
    "topic": "AVG",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "62.4",
      "78",
      "80",
      "NULL"
    ],
    "answerIndex": 1,
    "explanation": "NULL diabaikan: (85+70+92+65)/4 = 78.",
    "xp": 20,
    "code": "SELECT AVG(nilai) FROM siswa;"
  },
  {
    "id": "sql-q-14",
    "trackId": "sql",
    "level": 14,
    "tier": "menengah",
    "topic": "GROUP BY",
    "type": "OUTPUT",
    "prompt": "Berapa jumlah siswa di Bandung?",
    "options": [
      "1",
      "2",
      "3",
      "5"
    ],
    "answerIndex": 1,
    "explanation": "Jawaban yang tepat adalah B.",
    "xp": 20,
    "code": "SELECT kota, COUNT(*) FROM siswa GROUP BY kota;"
  },
  {
    "id": "sql-q-15",
    "trackId": "sql",
    "level": 15,
    "tier": "menengah",
    "topic": "HAVING",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "Jakarta",
      "Jakarta, Bandung",
      "Surabaya",
      "Semua kota"
    ],
    "answerIndex": 0,
    "explanation": "Jakarta 88.5, Bandung 70 (NULL diabaikan), Surabaya 65.",
    "xp": 20,
    "code": "SELECT kota, AVG(nilai) FROM siswa\nGROUP BY kota\nHAVING AVG(nilai) > 75;"
  },
  {
    "id": "sql-q-16",
    "trackId": "sql",
    "level": 16,
    "tier": "menengah",
    "topic": "WHERE vs HAVING",
    "type": "KONSEP",
    "prompt": "Perbedaan WHERE dan HAVING adalah…",
    "options": [
      "Sama saja",
      "WHERE memfilter baris **sebelum** pengelompokan, HAVING memfilter **hasil** GROUP BY",
      "HAVING lebih cepat",
      "WHERE hanya untuk angka"
    ],
    "answerIndex": 1,
    "explanation": "Jawaban yang tepat adalah B.",
    "xp": 20
  },
  {
    "id": "sql-q-17",
    "trackId": "sql",
    "level": 17,
    "tier": "menengah",
    "topic": "Alias",
    "type": "ISI",
    "prompt": "Lengkapi agar kolom tampil dengan nama `nama_siswa`:\n`SELECT nama ____ nama_siswa FROM siswa;`",
    "options": [
      "`IS`",
      "`AS`",
      "`TO`",
      "`=`"
    ],
    "answerIndex": 1,
    "explanation": "Jawaban yang tepat adalah B.",
    "xp": 20
  },
  {
    "id": "sql-q-18",
    "trackId": "sql",
    "level": 18,
    "tier": "menengah",
    "topic": "INNER JOIN",
    "type": "OUTPUT",
    "prompt": "Berapa baris hasilnya?",
    "options": [
      "3",
      "4",
      "5",
      "6"
    ],
    "answerIndex": 2,
    "explanation": "satu baris per data pendaftaran yang cocok (5).",
    "xp": 20,
    "code": "SELECT s.nama, k.nama\nFROM siswa s\nJOIN pendaftaran p ON s.id = p.siswa_id\nJOIN kursus k ON k.id = p.kursus_id;"
  },
  {
    "id": "sql-q-19",
    "trackId": "sql",
    "level": 19,
    "tier": "menengah",
    "topic": "LEFT JOIN",
    "type": "OUTPUT",
    "prompt": "Siswa mana yang `kursus_id`-nya NULL?",
    "options": [
      "Tidak ada",
      "Dewi",
      "Eka",
      "Budi"
    ],
    "answerIndex": 2,
    "explanation": "LEFT JOIN mempertahankan semua baris tabel kiri, termasuk yang tidak punya pasangan.",
    "xp": 20,
    "code": "SELECT s.nama, p.kursus_id\nFROM siswa s\nLEFT JOIN pendaftaran p ON s.id = p.siswa_id;"
  },
  {
    "id": "sql-q-20",
    "trackId": "sql",
    "level": 20,
    "tier": "menengah",
    "topic": "PRIMARY KEY",
    "type": "KONSEP",
    "prompt": "Fungsi PRIMARY KEY adalah…",
    "options": [
      "Mengurutkan tabel",
      "Penanda unik setiap baris, tidak boleh duplikat dan tidak boleh NULL",
      "Menghubungkan ke tabel lain",
      "Mengenkripsi data"
    ],
    "answerIndex": 1,
    "explanation": "yang menghubungkan ke tabel lain adalah FOREIGN KEY.",
    "xp": 20
  },
  {
    "id": "sql-q-21",
    "trackId": "sql",
    "level": 21,
    "tier": "mahir",
    "topic": "Subquery",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "Citra",
      "Andi, Citra",
      "Andi, Budi, Citra",
      "Semua"
    ],
    "answerIndex": 1,
    "explanation": "rata-rata 78; yang di atasnya 85 & 92.",
    "xp": 30,
    "code": "SELECT nama FROM siswa\nWHERE nilai > (SELECT AVG(nilai) FROM siswa);"
  },
  {
    "id": "sql-q-22",
    "trackId": "sql",
    "level": 22,
    "tier": "mahir",
    "topic": "JOIN + GROUP BY",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "Python 2, JavaScript 2, SQL 1",
      "Python 1, JavaScript 2, SQL 2",
      "Python 3, JavaScript 1, SQL 1",
      "Semua 5"
    ],
    "answerIndex": 0,
    "explanation": "Jawaban yang tepat adalah A.",
    "xp": 30,
    "code": "SELECT k.nama, COUNT(*) AS jumlah\nFROM kursus k\nJOIN pendaftaran p ON k.id = p.kursus_id\nGROUP BY k.nama;"
  },
  {
    "id": "sql-q-23",
    "trackId": "sql",
    "level": 23,
    "tier": "mahir",
    "topic": "FOREIGN KEY",
    "type": "KONSEP",
    "prompt": "Jika `pendaftaran.siswa_id` adalah FOREIGN KEY ke `siswa.id`, apa yang terjadi saat menjalankan `INSERT INTO pendaftaran VALUES (99, 1);`?",
    "options": [
      "Berhasil, siswa 99 otomatis dibuat",
      "Ditolak karena siswa id 99 tidak ada (pelanggaran constraint)",
      "Berhasil dengan peringatan",
      "Data siswa_id diubah jadi NULL"
    ],
    "answerIndex": 1,
    "explanation": "foreign key menjaga *integritas referensial*.",
    "xp": 30
  },
  {
    "id": "sql-q-24",
    "trackId": "sql",
    "level": 24,
    "tier": "mahir",
    "topic": "CASE WHEN",
    "type": "OUTPUT",
    "prompt": "Grade untuk Eka adalah…",
    "options": [
      "NULL",
      "A",
      "B",
      "C"
    ],
    "answerIndex": 3,
    "explanation": "perbandingan dengan NULL bernilai *unknown* (bukan true), sehingga jatuh ke `ELSE`.",
    "xp": 30,
    "code": "SELECT nama,\n  CASE WHEN nilai >= 80 THEN 'A'\n       WHEN nilai >= 70 THEN 'B'\n       ELSE 'C' END AS grade\nFROM siswa;"
  },
  {
    "id": "sql-q-25",
    "trackId": "sql",
    "level": 25,
    "tier": "mahir",
    "topic": "NOT IN / Anti-Join",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "Dewi",
      "Eka",
      "Budi, Eka",
      "Tidak ada"
    ],
    "answerIndex": 1,
    "explanation": "Eka belum mendaftar kursus apa pun.",
    "xp": 30,
    "code": "SELECT nama FROM siswa\nWHERE id NOT IN (SELECT siswa_id FROM pendaftaran);"
  },
  {
    "id": "sql-q-26",
    "trackId": "sql",
    "level": 26,
    "tier": "mahir",
    "topic": "Window Function",
    "type": "KONSEP",
    "prompt": "Untuk nilai `90, 90, 80` yang diurutkan menurun, hasil `RANK()` dan `DENSE_RANK()` berturut-turut adalah…",
    "options": [
      "1,2,3 dan 1,1,2",
      "1,1,3 dan 1,1,2",
      "1,1,2 dan 1,1,3",
      "1,1,2 dan 1,2,3"
    ],
    "answerIndex": 1,
    "explanation": "RANK melompati peringkat setelah nilai seri, DENSE_RANK tidak.",
    "xp": 30
  },
  {
    "id": "sql-q-27",
    "trackId": "sql",
    "level": 27,
    "tier": "mahir",
    "topic": "CTE",
    "type": "OUTPUT",
    "prompt": "Apa output dari kode berikut?",
    "options": [
      "Bandung",
      "Jakarta",
      "Surabaya",
      "Error"
    ],
    "answerIndex": 1,
    "explanation": "CTE (`WITH`) membuat \"tabel sementara\" yang bisa dipakai ulang; rata-rata tertinggi Jakarta (88.5).",
    "xp": 30,
    "code": "WITH rata AS (\n  SELECT kota, AVG(nilai) AS r FROM siswa GROUP BY kota\n)\nSELECT kota FROM rata WHERE r = (SELECT MAX(r) FROM rata);"
  },
  {
    "id": "sql-q-28",
    "trackId": "sql",
    "level": 28,
    "tier": "mahir",
    "topic": "Index",
    "type": "KONSEP",
    "prompt": "Pernyataan yang **benar** tentang INDEX adalah…",
    "options": [
      "Mempercepat semua operasi tanpa kekurangan",
      "Mempercepat pencarian/SELECT, tetapi memperlambat INSERT/UPDATE dan memakan ruang penyimpanan",
      "Hanya bisa dibuat di PRIMARY KEY",
      "Menghapus data duplikat"
    ],
    "answerIndex": 1,
    "explanation": "Jawaban yang tepat adalah B.",
    "xp": 30
  },
  {
    "id": "sql-q-29",
    "trackId": "sql",
    "level": 29,
    "tier": "mahir",
    "topic": "Transaction",
    "type": "OUTPUT",
    "prompt": "Apa kondisi saldo setelahnya?",
    "options": [
      "Rekening 1 berkurang 100",
      "Rekening 2 bertambah 100",
      "Tidak ada perubahan, semua dibatalkan",
      "Error"
    ],
    "answerIndex": 2,
    "explanation": "transaksi bersifat *atomic* (prinsip ACID): semua berhasil (`COMMIT`) atau semua dibatalkan (`ROLLBACK`).",
    "xp": 30,
    "code": "BEGIN;\nUPDATE rekening SET saldo = saldo - 100 WHERE id = 1;\nUPDATE rekening SET saldo = saldo + 100 WHERE id = 2;\nROLLBACK;"
  },
  {
    "id": "sql-q-30",
    "trackId": "sql",
    "level": 30,
    "tier": "mahir",
    "topic": "Keamanan: SQL Injection",
    "type": "DEBUG",
    "prompt": "Jika pengguna mengetik `' OR '1'='1`, apa yang terjadi dan bagaimana mencegahnya?",
    "options": [
      "Tidak ada efek; cukup pakai huruf kecil",
      "Query mengembalikan **semua** user; cegah dengan *parameterized query / prepared statement*",
      "Database terhapus; cegah dengan backup",
      "Error sintaks; cegah dengan try/catch"
    ],
    "answerIndex": 1,
    "explanation": "jangan pernah menggabungkan input pengguna langsung ke query. Contoh aman: `cursor.execute(\"SELECT * FROM users WHERE nama = ?\", (input_user,))`.",
    "xp": 30,
    "code": "query = \"SELECT * FROM users WHERE nama = '\" + input_user + \"'\""
  }
]
