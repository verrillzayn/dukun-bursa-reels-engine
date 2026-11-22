# Review sampel shot 12-14

Tanggal 19 November 2026. Persetujuan storyboard dan implementasi sampel tercatat dalam [production.json](../production.json). Persetujuan hasil sampel dan final episode belum ada. Tidak ada render/export.

## Komposisi dan arah

BiRateSample: 1080 x 1920, 30 fps, 4062 frame. Original WAV disajikan sebagai regular copy dengan Audio pada waktu nol, playbackRate 1, tanpa trim. Metadata browser 135.38 detik. Visual dan caption hanya pada frame 2586-3298; frame di luarnya hitam. Studio ditinggalkan paused pada frame 2586.

Pedal rem/stabilitas dan gas/likuiditas berada pada sasis bersama. Gerak pedal mengikuti kandidat ucapan rem 91,22 dan gas 91,82. Kamera naik melalui jalur kontrol, rem menuju Rp dan gas menuju bank. GWM BUK 9% ke 8% efektif 1 November, dengan reservoir tetap berisi. KLM memakai jalur putus-putus terpisah dan tanpa angka tambahan. Dana menyusuri jalur bank menuju usaha dan angka kredit. Label Oktober 2026/yoy serta keterangan data sebelum keputusan 18 November muncul bersama angka.

Referensi yang diadopsi dari catatan video-002: handoff lewat gerak objek dan kamera mengikuti hubungan sebelum hold. Tidak mengklaim rekonstruksi keyframe asli. Semua bentuk mekanisme native konseptual, angka berasal dari bukti BI lokal. Tidak menambah musik/SFX untuk sampel.

## Pemeriksaan terarah

- TypeScript noEmit dan ESLint implementasi serta Root lulus.
- Portability lulus. Caption: 258 kata, timestamps valid, sama dengan transkrip.
- Tangkapan Studio frame 2585, 2740, 2845, 2960, 3075, 3210, 3300 tersedia dalam [preview](sample-preview/). Contact sheet dan frame GWM diperiksa untuk hierarki, overlap, sumber, caption dan batas hitam. Tidak ada gambar gagal dimuat.
- Playback Studio dijalankan dari 86,2 sampai 109,666666 detik, playbackRate 1, media paused false saat pemeriksaan akhir. Ini membuktikan jalur playback dan clock bergerak, bukan verifikasi dengar atau jaminan tanpa dropped frame.
- Caption sampel memakai kata asli dan sorotan kata aktif. Timing tetap ASR kandidat, termasuk BI, rem, bank, likuiditas dan tiga belas koma dua satu persen yang memiliki flag/null confidence. Tidak dikoreksi tanpa bukti dengar. Perceptual speech sync masih perlu review pengguna.

## Batas dan langkah berikutnya

Review di [Studio](http://localhost:3000/BiRateSample), seek frame 2586 atau 01:26.20. Nilai gerak rem/gas, kamera menuju bank, pemisahan KLM/GWM, handoff angka dan caption. Tidak lanjut implementasi episode penuh atau export sampai instruksi berikutnya.
