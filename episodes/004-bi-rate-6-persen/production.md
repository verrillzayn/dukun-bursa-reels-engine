# Production

Current stage: opening-redesign-feedback-recorded.

Feedback pengguna terbaru, untuk episode 5: movement kamera BiRateRedesign disukai. Elemen dan animasi elemennya tidak disukai; pilihan elemen dinilai kurang kreatif dan tema perlu lebih sesuai Dukun Bursa. Persetujuan hanya pada movement kamera, bukan hasil keseluruhan. [Pernyataan asli dan batas scope](../../production-memory/episodes/004-bi-rate-6-persen/evidence.md#opening-redesign-user-feedback-for-episode-5). Feedback sudah dicatat; tidak ada revisi video atau produksi episode 5 pada permintaan ini.

22 November 2026: pengguna meminta recreate pembuka dari nol, sekitar 13,20 detik, mengutamakan skill motion-graphics/cinematic-camera/article-highlights baru. [Preview pembanding](http://localhost:3000/BiRateRedesign) tersedia. Gerakan selesai sebelum 13,2 detik lalu hold sampai batas kalimat sekitar 14,29 detik. Komposisi penuh tetap mempertahankan sumber narasi utuh 135,38 detik pada 1x; visual setelah pembuka di luar scope versi pembanding ini. Dark charcoal, lime flat, logo asli, musik existing gain aktual 0.025, SFX existing di-retime. [Rencana, bukti dan pemeriksaan](analysis/redesign-opening/review.md), [kode](implementation/RedesignOpening.tsx). TypeScript/lint dan capture frame lulus; reviewer visual terpisah menerima dua koreksi untuk review Studio. Playback teknis tanpa page error; balance dengar dan sinkronisasi per kata belum diverifikasi secara perseptual. Hasil belum disetujui pengguna. Tidak ada render/export atau perubahan skill.

Pengguna mengizinkan kelanjutan: "oke, coba generate sisanya bro". Seluruh 17 shot sekarang diimplementasikan untuk Studio. Instruksi ini mengizinkan implementasi, bukan persetujuan final hasil atau render/export.

[Preview penuh](http://localhost:3000/BiRateReview), 4062 frame pada 30 fps. Audio asli utuh 135,38 detik pada 1x dan volume 1. Hash audio serta serving copy sudah diperiksa. [Catatan implementasi dan verifikasi](analysis/full-review.md), [contact sheet](analysis/full-preview/contact-sheet.jpg), [kode penuh](implementation/Episode.tsx).

Opening dipertahankan; scene lanjut memakai bab ink/paper, jalur sebab/mekanisme yang tersambung, pergantian fokus, overlap, dan exit. TypeScript, ESLint terarah, portability, frame utama dan transisi diperiksa. Pada implementasi awal, lima cue taktil pelan ditambahkan; pembaruan audio tercatat di bawah. Sinkronisasi dengar per kata tetap belum terverifikasi; flag ASR dipertahankan.

[Preview opening saja](http://localhost:3000/BiRateOpening) dan [sampel shot 12-14](http://localhost:3000/BiRateSample) tetap tersedia. Bukti nama seri kurs dan spot penutupan masih manual_required. Angka kurs tambahan dan label spot tidak ditampilkan; klaim kurs pada narasi asli belum terverifikasi sepenuhnya. Lihat batas faktual pada [review penuh](analysis/full-review.md).

Revisi terbaru menanggapi feedback material dan rasa gerak: kertas berserat/lipatan CC0 yang diunduh, tint antarlembar, tape/tepi cutout, bayangan kontak, antisipasi/settle, highlight MSCI dua sapuan, dan box caption seluruh episode. [Catatan revisi dan sumber aset](analysis/material-revision.md), [contact sheet terbaru](analysis/material-revision/contact-sheet.jpg).

Pemeriksaan kode, frame material, progres highlight serta playback teknis transisi terkait lulus. Audio tetap sama. Rasa gerak/material belum dinilai pengguna; verifikasi dengar penuh dan bukti kurs/spot tetap tertunda.

Revisi posisi terbaru menyelesaikan feedback timestamp: marker inflasi dirapikan, INVESTOR diperkecil, label bertahan dan badge biaya pinjaman dihapus, kamera kredit dibatasi dengan judul di luar kamera, lengkung Rp dihapus, serta bangunan kredit diturunkan. [Rincian dan pemeriksaan](analysis/composition-revision.md), [contact sheet terbaru](analysis/composition-revision/contact-sheet.jpg). Hasil belum dinilai pengguna.

SFX terbaru: 11 whoosh lembut, dua gesekan highlighter MSCI, dan dua aksen kontrak/angka, dengan lima cue lama dipertahankan. [Cue map dan verifikasi](analysis/sfx-revision.md). Kode dan file/durasi cue lulus pemeriksaan. Browser pemeriksaan masih melaporkan FFmpegDemuxer read error pada narasi setelah dua percobaan; audit dengar balance belum terverifikasi. Hash narasi dan byte-range server valid.

Berikutnya review suara di Studio, terutama 46–48 detik dan transisi utama. Audio tetap utuh; tidak render/export. [Riwayat dan persetujuan](production.json).

Musik sesuai permintaan pengguna dipasang sepanjang komposisi: `mmaudio-start-somewhere-good-512524.mp3`, gain linear 0.015 atau 1,5% sekitar -36,5 dB. File 110,832 detik di-loop untuk mengisi 135,38 detik. Narasi asli 1x dan SFX tetap. TypeScript dan ESLint terarah lulus; balance dengar belum terverifikasi karena kendala browser di atas. Menunggu review Studio, tanpa render/export.
