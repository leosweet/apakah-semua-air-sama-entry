// Apakah semua air sama? — satu baris jawaban dalam Bahasa Indonesia.
// Program ini hanya menulis teks final ke /output/entry.txt, deterministik.
import { writeFileSync, mkdirSync } from "node:fs";

const entry =
  "Tidak—air mineral Rp5.000 dan air keran sama-sama H₂O, cuma yang satu bikin dompet menangis, yang satu bikin perut protes.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
