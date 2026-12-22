// Menanam template JSON ke dalam index.html, supaya halaman bisa dibuka sebagai satu file tanpa server.
// Jalankan setiap kali template berubah: node gabung-template.mjs
import { readFileSync, writeFileSync } from "node:fs";

const di = (jalur) => new URL(jalur, import.meta.url);
const baca = (jalur) => JSON.parse(readFileSync(di(jalur), "utf8"));

const BAHASA = ["id", "en", "cn"];
const data = Object.fromEntries(BAHASA.map((kode) => [
  kode,
  baca(`templates-${kode}/index.json`).templates.map((t) => ({
    id: t.slug,
    judul: t.title,
    data: baca(`templates-${kode}/${t.file}`),
  })),
]));

const halaman = readFileSync(di("index.html"), "utf8");
const pola = /(<script type="application\/json" id="data-template">)[\s\S]*?(<\/script>)/;
if (!pola.test(halaman)) throw new Error("Tempat data template tidak ditemukan di index.html");
// "<" ditulis sebagai \u003c agar isi template tidak bisa menutup tag script.
const json = JSON.stringify(data, null, 1).replaceAll("<", "\\u003c");
writeFileSync(di("index.html"), halaman.replace(pola, (_, buka, tutup) => buka + json + tutup));
for (const kode of BAHASA) console.log(`${data[kode].length} template ${kode} ditanam ke index.html`);
