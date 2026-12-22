# contoh-apps

Kumpulan contoh aplikasi dan template AiCI.

## Halaman template grup channel Claude Duet

`index.html` adalah satu file tanpa server. Unduh, lalu buka di browser laptop atau ponsel. Pilih template, isi bagian kosong seperti `[nama klien]`, dan salin tiap bagian ke Claude Duet. Isian hanya tersimpan di browser yang dipakai.

Template dibaca dari `templates/`. Selama folder itu belum ada, halaman memakai satu contoh dari `contoh/`. Setiap kali template berubah, tanam ulang ke halaman (perlu Node.js):

```
node gabung-template.mjs
```
