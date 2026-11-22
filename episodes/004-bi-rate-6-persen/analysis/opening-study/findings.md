# Studi opening dan review scene 1

19 November 2026. Pengguna meminta mempelajari production memory, research/video-breakdowns, khusus ref-001 detik 1-5, lalu generate scene 1. Ini izin implementasi scene 1, bukan persetujuan hasil atau izin episode penuh/export.

## Temuan memory

Bukti episode 001, 002, dan 003 dibaca, termasuk kritik background polos, kamera seperti slide, gerak statis, kurang kedalaman dan timing, juga kritik efek Likuiditas yang terlalu ramai. Permintaan pengurangan dekor teks pada scene penjelasan tetap berlaku sesuai konteks. Laporan perbaikan sebelumnya bukan bukti kepuasan pengguna. Kegagalan sampel saat ini: background didominasi gradient/garis dan perjalanan satu kelompok besar, kurang staging serta respons independen support/foreground.

## Pengamatan referensi

[Contact sheet baru](ref-001-1-5.jpg) dari source.mp4 lokal pada 1, 1.4, 1.8, 2.2, 2.8, 3.4, 4, 4.4, 4.7, 5 detik. Ekstraksi still dengan OpenCV, tanpa encode video. Existing breakdown dan studi episode 003 juga dibaca. Tidak melakukan OCR/ASR ulang atau mengklaim rekonstruksi kamera/keyframe asli.

Teramati: 1-1.4 detik susunan judul terlihat tajam; pada 1.8 detik fokus melembut; 2.2-4 detik judul relatif settle, garis oval dan crop objek depan berubah. Di 4.4 detik susunan lama berpindah dan teks baru masuk dengan blur. Pada 4.7-5 detik susunan baru terbaca, foreground hijau tetap dipotong batas frame. Ini observasi frame sampel, bukan hasil pengukuran kecepatan kontinu.

Diadopsi untuk scene 1: fokus masuk, hold terbaca, elemen lapis berbeda dengan crop/parallax, lalu overlap susunan lama dan baru. Tidak menyalin oversized decorative lettering karena memory menegur dekor teks yang mengganggu. Timing disesuaikan narasi episode, bukan memindahkan cut referensi 4.37 detik secara literal.

## Implementasi

[Opening](../../implementation/Opening.tsx) terpisah dari sampel shot 12-14 yang tetap tersedia. BiRateOpening berisi audio asli 135.38 detik 1x, 4062 frame. Scene 1 saja frame 0-184; mulai 185 hitam. Logo asli tetap proporsional, native conceptual Rp dan lembar portofolio tanpa harga/kurva historis.

- 0-0.8 detik: emblem Rp dan type resolve, bracket depan serta latar datang dengan jarak dan waktu berbeda.
- 1.15-2.1: garis pelindung terbentuk dan centang masuk mengikuti kandidat ucapan diselamatkan. Baca/hold sampai sekitar 2.65.
- 2.55-3.75: lembar portofolio datang dari kanan bawah mendahului fokus kata saham. Rupiah mundur kiri atas; judul lama menyerahkan fokus ke pertanyaan. Bracket dan latar bergerak pada kedalaman berbeda.
- 3.75-5.4: hold pertanyaan dan portofolio, kisi aset adalah ilustrasi, bukan grafik harga. Aksen risiko kecil muncul sekitar 4.06-4.6. Tidak menyatakan saham pasti rugi.
- 5.4-6.14: lembar portofolio membesar melewati lensa. Kelanjutan shot 2 belum dibuat, lalu hitam sesuai scope preview.

## Verifikasi

TypeScript noEmit dan ESLint file opening serta Root lulus. Studio frame 15,45,78,99,135,171,185 ditangkap; kisi portofolio diperbaiki menjadi matriks agar tidak mirip grafik harga, lalu final frame 105 dan 150 diperiksa. [Contact sheet akhir](../opening-preview/contact-sheet.jpg) memakai frame 15,45,78,105,150,185. Pemeriksaan visual untuk hierarki, crop, grain, layering dan caption. Frame exit 171 tersedia sebagai tahap blur.

Playback Studio dijalankan, kemudian pengukuran teknis media pada waktu 3.112519 detik menunjukkan paused false dan rate 1. Setelah pause/seek 3.5, metadata media menunjukkan durasi 135.38. Ini tidak membuktikan perceptual speech sync, bebas dropped frame, atau review dengar penuh. Caption tetap timing kandidat ASR, termasuk diselamatkan dan lo yang berflag. Validasi caption yang tidak berubah dipakai ulang.

[Preview](http://localhost:3000/BiRateOpening) ditinggalkan paused di frame 0. Stop untuk review scene 1. Tidak membuat episode penuh atau render/export.
