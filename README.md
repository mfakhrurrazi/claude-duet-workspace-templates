# duet-workspace-templates

**Bahasa Indonesia** | [English](README.en.md) | [简体中文](README.cn.md)

Dua puluh template grup channel Claude Duet dari AiCI, dalam bahasa Indonesia, Inggris, dan Cina. Tiap template berisi lima channel lengkap dengan topik, instruksi, daftar file rujukan, dan prompt pertama.

Versi Indonesia ada di [templates-id](templates-id), Inggris di [templates-en](templates-en), dan Cina di [templates-cn](templates-cn). Nomor dan susunannya sama.

![Halaman untuk memilih, mengisi, dan menyalin template](docs/halaman-laptop.png)

## Cara memakai

1. Buka [index.html](index.html), lalu tekan tombol unduh (Download raw file).
2. Buka file itu di browser laptop atau ponsel. Tidak perlu internet.
3. Pilih template dan isi bagian kosong, misalnya `[nama klien]`.
4. Tekan Salin di tiap bagian, lalu tempel ke Claude Duet.

Halaman ini baru memuat versi Indonesia. Untuk versi Inggris dan Cina, salin langsung dari file di foldernya.

Isian Anda hanya tersimpan di browser yang dipakai.

## Daftar template

| No | Template | Untuk siapa | Channel |
|---:|---|---|---|
| 0 | [Produk Pengetahuan](templates-id/0-produk-pengetahuan_v1.0.json) | Trainer atau penulis yang menjual buku dan pelatihan | inti, buku, pelatihan, jualan, konten |
| 1 | [Proyek Klien (Training Perusahaan)](templates-id/1-proyek-klien_v1.0.json) | Penyelenggara training korporat | inti, proposal, materi, jadwal, laporan |
| 2 | [UMKM Jualan Online](templates-id/2-umkm-jualan-online_v1.0.json) | Pemilik UMKM yang jualan di marketplace dan Instagram | inti, produk, konten, iklan, layanan-pelanggan |
| 3 | [Riset / Skripsi Mahasiswa](templates-id/3-riset-skripsi_v1.0.json) | Mahasiswa S1, S2, atau S3 | inti, sumber, metode, naskah, revisi |
| 4 | [Rumah Tangga (Pindahan / Renovasi)](templates-id/4-rumah-tangga_v1.0.json) | Keluarga yang sedang renovasi atau pindahan rumah | inti, anggaran, tukang, belanja, jadwal |
| 5 | [Rekrutmen HRD](templates-id/5-rekrutmen-hrd_v1.0.json) | Tim HRD | inti, lowongan, seleksi, wawancara, onboarding |
| 6 | [Event / Seminar / Webinar](templates-id/6-event-webinar_v1.0.json) | Panitia event | inti, pembicara, promosi, pendaftaran, hari-h |
| 7 | [Konten Kreator](templates-id/7-konten-kreator_v1.0.json) | Kreator YouTube, TikTok, atau Instagram | inti, ide, naskah, produksi, jadwal |
| 8 | [Produktivitas Pribadi](templates-id/8-produktivitas-pribadi_v1.0.json) | Karyawan, pekerja lepas, atau pemimpin tim yang ingin kerjanya lebih teratur | inti, rencana-harian, tugas, rapat, evaluasi-mingguan |
| 9 | [Operasional dan SOP Usaha](templates-id/9-operasional-sop_v1.0.json) | Pemilik usaha atau manajer operasional | inti, sop, tugas-tim, vendor, laporan |
| 10 | [Belajar dan Persiapan Ujian](templates-id/10-belajar-persiapan-ujian_v1.0.json) | Pelajar, mahasiswa, atau peserta ujian masuk dan sertifikasi | inti, jadwal, rangkuman, latihan-soal, evaluasi |
| 11 | [Guru dan Bahan Ajar](templates-id/11-guru-bahan-ajar_v1.0.json) | Guru sekolah atau pengajar bimbingan belajar | inti, modul-ajar, soal, penilaian, info-orang-tua |
| 12 | [Pembuatan Aplikasi dan Website](templates-id/12-aplikasi-website_v1.0.json) | Pemilik usaha, pemula, atau tim kecil yang membuat aplikasi atau website | inti, kebutuhan, desain, pengembangan, uji-rilis |
| 13 | [Kampanye Pemasaran](templates-id/13-kampanye-pemasaran_v1.0.json) | Tim pemasaran, agensi, atau pemilik merek | inti, strategi, materi, iklan, laporan |
| 14 | [Keuangan Pribadi dan Keluarga](templates-id/14-keuangan-keluarga_v1.0.json) | Perorangan, pasangan, atau keluarga yang ingin keuangannya lebih rapi | inti, anggaran, pengeluaran, tabungan-utang, evaluasi-bulanan |
| 15 | [Penjualan dan Data Pelanggan](templates-id/15-penjualan-pelanggan_v1.0.json) | Tenaga penjual atau pemilik usaha yang menjual langsung ke pelanggan | inti, prospek, penawaran, tindak-lanjut, laporan |
| 16 | [Lamaran Kerja dan Karier](templates-id/16-lamaran-kerja-karier_v1.0.json) | Pencari kerja, lulusan baru, atau karyawan yang ingin pindah karier | inti, lowongan, cv-surat, wawancara, pengembangan-diri |
| 17 | [Keuangan dan Pembukuan Usaha](templates-id/17-pembukuan-usaha_v1.0.json) | Pemilik usaha kecil atau staf administrasi keuangan | inti, transaksi, tagihan, pajak, laporan |
| 18 | [Merintis Usaha Baru](templates-id/18-merintis-usaha_v1.0.json) | Calon pengusaha atau pemilik ide usaha baru | inti, riset-pasar, model-bisnis, izin-modal, peluncuran |
| 19 | [Kesehatan dan Kebugaran](templates-id/19-kesehatan-kebugaran_v1.0.json) | Orang dewasa sehat yang ingin hidup lebih teratur | inti, olahraga, menu, kebiasaan, evaluasi |

Nama channel di Duet diberi awalan sesuai templatenya, misalnya `klien-inti` dan `klien-proposal`.

## Yang perlu diketahui

- Template ini versi 1.0 dan belum diuji di Claude Duet. Periksa hasilnya sebelum dipakai untuk pekerjaan penting.
- File rujukan baru berupa nama dan keterangan satu baris. Isinya Anda buat sendiri.
- Instruksi dan prompt ditulis dalam bahasa Inggris di semua versi. Bagian lainnya mengikuti bahasa foldernya, tetapi nama channel dan nama file di versi Cina memakai bahasa Inggris.
- Versi Inggris dan Cina belum diperiksa penutur asli.

## Mengubah template

Ubah file di folder `templates-id/`, sesuaikan terjemahannya di `templates-en/` dan `templates-cn/`, lalu perbarui halamannya dengan Node.js:

```
node gabung-template.mjs
```
