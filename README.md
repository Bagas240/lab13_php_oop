# Praktikum 13: Testing, Debugging, Evaluasi Performa dan Usability

| Identitas | Keterangan |
| --- | --- |
| Nama | Bagas Arya Ramadhan |
| NIM | 312510328 |
| Kelas | i251D |
| Mata Kuliah | Pemrograman Web |
| Dosen | Agung Nugroho, S.Kom., M.Kom. |
| Kampus | Universitas Pelita Bangsa |

## Deskripsi
Aplikasi modular PHP OOP untuk mengelola artikel dan kategori, dengan registrasi, login, logout, dan hak akses. Praktikum ini menambahkan pagination dan pencarian artikel dengan Fetch API, lalu menguji kualitas aplikasi.

## Struktur File Tambahan
```
lab10_php_oop/
├── api/artikel-list.php
├── assets/js/artikel-list.js
└── module/artikel/index.php
```
File `class/Database.php` ditambah method `getConnection()`.

## Cara Menjalankan
1. Letakkan folder `lab10_php_oop` di `C:\xampp\htdocs`.
2. Start Apache dan MySQL di XAMPP.
3. Import `database.sql` lewat phpMyAdmin (hanya untuk database baru).
4. Buka `http://localhost/lab10_php_oop/artikel/index`.

## Lingkungan Pengujian
Windows 11, Google Chrome 159.0.8154.113, Apache 2.4.65, PHP 8.5.12, MariaDB 10.11.16.

## Cara Kerja
- **LIMIT/OFFSET:** 10 data per halaman, OFFSET = (halaman - 1) x 10.
- **Fetch API:** meminta JSON ke `api/artikel-list.php` tanpa memuat ulang halaman.
- **Debounce:** request dikirim 350 ms setelah pengguna berhenti mengetik. Kata kunci baru selalu mulai dari halaman 1.

## Hasil Pengujian
| Kelompok | Hasil |
| --- | --- |
| TC-01 s.d. TC-15 | PASS |
| AJ-01 s.d. AJ-08 | PASS |
| X-01 s.d. X-05 | PASS (X-02 setelah perbaikan) |

![Login](screenshots/tc01.png)
![Halaman 2](screenshots/aj02.png)
![Halaman 1](screenshots/aj03.png)
![Pencarian cocok](screenshots/aj04.png)
![Pencarian tidak cocok](screenshots/aj05.png)
![Request dan respons JSON](screenshots/network.png)
![API berhasil](screenshots/tc09.png)
![Akses ditolak](screenshots/tc15.png)
![MySQL mati](screenshots/aj08.png)
![Status 500](screenshots/x04.png)

## Debugging
**Temuan 1: `%` dianggap wildcard.** Semua data tampil. Diperbaiki dengan:
```php
$like = '%' . addcslashes($keyword, '\\%_') . '%';
```
Uji ulang: 0 data. AJ-04, AJ-05, AJ-07 tetap lulus.

![Sebelum](screenshots/x02-sebelum.png)
![Sesudah](screenshots/x02-sesudah.png)

**Temuan 2: `q[]=a` menghasilkan HTTP 500.** `trim()` menerima array. Belum diperbaiki; disarankan cek `is_string`.

![Status 500](screenshots/tc10.png)
![Log](screenshots/log-error.png)

## Performa Daftar Artikel (25 data)
| Indikator | Sebelum | Sesudah |
| --- | --- | --- |
| Request | 2 | 4 |
| Transferred | 14,9 kB | 2,8 kB |
| Lighthouse | 100 | 100 |

Halaman login: 2 request, 1,2 kB, Lighthouse 100.

![Network sebelum](screenshots/perf-sebelum-network.png)
![Lighthouse sebelum](screenshots/perf-sebelum-lighthouse.png)
![Network sesudah](screenshots/perf-sesudah-network.png)
![Lighthouse sesudah](screenshots/perf-sesudah-lighthouse.png)

## Usability
Pengujian dengan responden nyata belum dilakukan. Angka S1 sampai S3 di laporan adalah data simulasi.

## Kesimpulan dan Rekomendasi
Fungsi utama berjalan sesuai harapan. Disarankan: validasi tipe parameter `q`, hapus data memakai POST dengan token CSRF, dan penataan menu.
