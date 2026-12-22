// Menanam template JSON ke dalam index.html, supaya halaman bisa dibuka sebagai satu file tanpa server.
// Jalankan setiap kali template berubah: node gabung-template.mjs
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const di = (jalur) => new URL(jalur, import.meta.url);
const baca = (jalur) => JSON.parse(readFileSync(di(jalur), "utf8"));

// templates/ berisi template final. Selama belum ada, pakai satu contoh.
const folder = existsSync(di("templates/index.json")) ? "templates" : "contoh";
const data = baca(`${folder}/index.json`).templates.map((t) => ({
  id: t.slug,
  judul: t.title,
  contoh: folder === "contoh",
  data: baca(`${folder}/${t.file}`),
}));

const halaman = readFileSync(di("index.html"), "utf8");
const pola = /(<script type="application\/json" id="data-template">)[\s\S]*?(<\/script>)/;
if (!pola.test(halaman)) throw new Error("Tempat data template tidak ditemukan di index.html");
// "<" ditulis sebagai \u003c agar isi template tidak bisa menutup tag script.
const json = JSON.stringify(data, null, 1).replaceAll("<", "\\u003c");
writeFileSync(di("index.html"), halaman.replace(pola, (_, buka, tutup) => buka + json + tutup));
console.log(`${data.length} template dari ${folder}/ ditanam ke index.html`);
