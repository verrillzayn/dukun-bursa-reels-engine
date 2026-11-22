# Revisi material, depth, caption dan highlight

19 November 2026. Pengguna meminta tekstur pada sheet BI dan bab paper sekitar detik 27, highlight MSCI yang dianimasikan, box caption, serta perbaikan layering/depth/transisi karena gerak masih terasa "Computerized animation". Pengguna mengakui gerak lebih natural dari sebelumnya, tetapi belum menyetujui hasil akhir.

[Preview](http://localhost:3000/BiRateReview), [contact sheet](material-revision/contact-sheet.jpg), [detail highlight](material-revision/highlight-detail.jpg).

## Referensi pengguna dan penerapannya

[Transkrip teknik editing](../assets/source/editing-technic-1.md) disalin utuh dari file pengguna, tanpa mengubah aslinya. Tiga prinsip yang diterapkan:

- Cut on action: keluarnya lembar BI dan masuknya halaman paper tetap overlap dalam gerak yang searah. Tepi halaman kini sedikit tidak rata, sehingga pergantian tidak hanya berupa bidang putih bersih.
- Blend mode mengikuti material: color map kertas berlatar putih memakai multiply. Untuk permukaan ink, median grayscale Paper001 sebesar 243 didekatkan ke 128 melalui brightness 0,527 sebelum contrast dan soft-light. Ini menghindari penggunaan tekstur putih mentah sebagai soft-light yang mengangkat seluruh warna.
- Rasa collage: lembar bawah berbeda tint dan kemiringan, bayangan kontak terpisah dari bayangan jatuh, tape ilustratif, lipatan, dan grain yang bergerak bersama objek. Gerak benda utama memakai antisipasi dan settle kecil; tidak menambahkan jitter acak atau shake pada semua elemen.

## Pencarian dan akuisisi aset

Kedua material adalah aset ilustratif untuk desain, bukan bukti faktual:

| Aset | Sumber dan lisensi | Peran |
| --- | --- | --- |
| Paper001, color map 1K JPG | [ambientCG Paper001](https://ambientcg.com/view?id=Paper001), [CC0 1.0](https://docs.ambientcg.com/license/) | Serat halus pada lembar, panel, tape, dan grain ink yang dinormalisasi |
| Paper003, color map 1K JPG | [ambientCG Paper003](https://ambientcg.com/view?id=Paper003), [CC0 1.0](https://docs.ambientcg.com/license/) | Variasi lipatan pada sheet BI, background/panel paper dan kontrak |

Metadata ambientCG menyebut teknik approximation; ini bukan klaim scan fisik atau foto dokumenter. Arsip ZIP asli, color map, metadata API, salinan halaman lisensi dan hash disimpan di [sumber tekstur](../assets/source/textures/). [Provenance terstruktur](../assets/source/textures/provenance.json). Unduhan awal 403 teratasi melalui endpoint resmi dengan User-Agent dan Referer. Tidak memerlukan login, pembelian, atau aset manual dari pengguna.

Runtime memakai regular copy dua color map lokal, bukan hotlink. Tidak ada gambar yang digenerasikan dengan AI. Original aset dan PDF tidak diedit; komposisi dan blend berlangsung di Remotion. Tape dan tepi potongan adalah ilustrasi native.

## Perubahan

- Sheet BI sekitar detik 19–27: dua lapisan kertas, tint hangat, tepi sedikit tidak rata, grain dan lipatan, tape, bayangan kontak serta jatuh. Kedatangan memiliki antisipasi/settle; keluar tetap mengikuti perhatian ke bab diagnosis.
- Bab paper mulai sekitar 27: tekstur penuh, lapisan bawah sage dengan tepi potongan, dan panel alarm berupa lembar kertas yang terangkat. Interior putih tidak lagi hanya gradient/garis.
- Lembar aset dan kontrak mendapat tekstur tersendiri. Kontrak memakai kertas lebih hangat, lapisan bawah, tape dan settle. Ikon bank/usaha memiliki bayangan cutout; tumpukan kewajiban juga diberi material serta bayangan.
- MSCI tetap memakai halaman PDF asli pengguna. Highlight bukan rectangle yang sudah hadir saat dokumen datang. Sapuan pertama 46,35–46,95 detik, sapuan kedua 47,02–47,55; garis sedikit tidak lurus, multiply di atas kalimat asli, lalu hold sebelum keluar.
- Box gelap mengikuti isi caption pada opening, seluruh scene episode, dan rem/gas. Teks paper dan highlight hijau dipertahankan; box kosong tidak ditampilkan pada scene baru/rem-gas ketika tidak ada page. Kata dan timestamp tidak diubah.
- Kamera rem/gas memakai ease pada awal/akhir perjalanan, menggantikan perpindahan linear antartitik. Tidak menambahkan gerak kontinu pada angka yang sedang dibaca.

## Pemeriksaan terarah

TypeScript noEmit, ESLint implementasi/Root, portability dan editor diagnostics lulus. Setelah penyesuaian easing highlight, lint file terkait lulus. Tidak mengulang suite yang tidak terpengaruh.

Frame 45, 570, 690, 810, 990, 1386, 1400, 1416, 1434, 1850, 2000, 2750 ditangkap dari Studio. Dua frame highlight diganti setelah easing sapuan diperbaiki. Contact sheet diperiksa untuk grain, lapisan/tepi kertas, shadow, kontras caption dan keterbacaan sumber. Detail highlight menunjukkan belum ada sapuan, baris pertama parsial, baris kedua parsial, lalu lengkap.

Seek DOM setelah waktu settle adapter menunjukkan stroke-dashoffset:

| Frame | Baris pertama | Baris kedua |
| --- | --- | --- |
| 1386 | 1 | 1 |
| 1400 | 0,461574 | 1 |
| 1416 | 0 | 0,715270 |
| 1434 | 0 | 0 |

Percobaan otomatis awal terlalu cepat membaca DOM sebelum seek selesai; dua RAF belum cukup untuk adapter Studio. Pembacaan ulang dengan settle 350 ms memberi progres yang cocok dengan capture. Ini masalah metode pemeriksaan, bukan alasan mengubah timing caption.

Playback teknis transisi BI/paper dan highlight MSCI diperiksa. Tidak ada runtime error pada observasi; media bergerak di sekitar 27,2 dan 47,53 detik, muted false, volume 1 dan rate 1. Penilaian akhir rasa gerak/material tetap membutuhkan playback pengguna; tidak mengklaim sudah menonton atau mendengar seluruh episode.

Hash audio asli sama dengan intake. Serving copy tekstur identik dengan color map sumber. Durasi tetap 135,38 detik, 4062 frame pada 30 fps, audio 1x tanpa trim. Tidak render/export. Batas faktual kurs/spot dan flag caption ASR dari [review penuh](full-review.md) tetap berlaku.

Berikutnya review pengguna, khusus 19–33 detik dan 46–48 detik. Hasil revisi belum disetujui.
