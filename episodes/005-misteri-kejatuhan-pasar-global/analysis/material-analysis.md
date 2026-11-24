# Episode 5: analisis materi

Status: analisis dan rencana aset siap diskusi, 22 November 2026. Belum ada persetujuan implementasi atau ekspor.

## Tujuan penonton

Investor ritel memahami bahwa perubahan kapitalisasi pasar tidak sama dengan jumlah uang yang ditransaksikan. Pertanyaan penutup mengalihkan perhatian dari uang yang dianggap hilang ke pembeli dan harga yang bersedia dibayar.

Audio final 127,24 detik, 3818 frame pada 30 fps. Tetap utuh pada 1x. Instruksi memangkas jeda/mengubah kecepatan dalam outline tidak diterapkan karena bertentangan dengan instruksi pengguna mengenai audio final.

## Struktur berdasarkan kandidat ASR

| Rentang detik | Fungsi | Tantangan penjelasan |
|---|---|---|
| 0–15,33 | Hook dan identitas seri | Tiga pasar melemah tidak berarti semua aset di dunia turun |
| 15,33–36,80 | Snapshot pasar dan hampir US$9T | Bedakan intraday, penutupan dan akumulasi sejak Agustus |
| 36,80–47,54 | Pertanyaan lalu pembongkaran asumsi | Pisahkan penilaian dengan perpindahan uang |
| 47,54–66,92 | 100 juta saham, Rp1.000 menjadi Rp900 | Harga marginal menilai ulang seluruh saham |
| 66,92–82,92 | Transaksi 1 juta saham | Uang Rp900 juta berpindah hanya untuk volume ilustratif |
| 82,92–104,52 | Korelasi, Treasury, batas klaim cash | Tidak menggambar arus dana antarpasar tanpa bukti |
| 104,52–127,24 | Wangsit dan teaser | Tutup jawaban part 1 sebelum tiga pemicu part 2 |

Waktu di atas kandidat, bukan timing final. Ada 238 kata dan 138 flag review. Validasi struktur/transkrip lulus; sinkronisasi dengar belum diverifikasi. Proses ASR awal gagal pada tipe confidence dari library. Pencocokan ulang memakai JSON raw yang sudah tersimpan berhasil tanpa mengubah engine atau menjalankan ASR ulang. Bukti: [raw](asr-raw.json), [caption](captions.json), [flag](caption-review.json).

## Pemeriksaan konsep

- 100.000.000 × Rp1.000 = Rp100 miliar.
- 100.000.000 × Rp900 = Rp90 miliar, selisih Rp10 miliar.
- 1.000.000 × Rp900 = Rp900 juta, belum termasuk biaya transaksi.
- Contoh merupakan asumsi perusahaan fiktif. Volume transaksi tersebut tidak diklaim sebagai satu-satunya penyebab penurunan harga.
- Jumlah saham tetap. Yang berubah ialah harga acuan dan nilai keseluruhan, bukan sepuluh persen kepemilikan yang lenyap.
- Pembeli membayar penjual. Penurunan kapitalisasi tidak menjadi panah uang menuju emas atau kas.
- Pada Treasury, harga naik dan yield turun. Jangan menggambar yield hijau menanjak sebagai bukti penguatan harga obligasi.

## Arah visual yang diusulkan

Satu dunia transaksi yang dapat ditelusuri kamera. Harga tawaran pembeli menjadi pusat sebab-akibat. Kamera bergerak dari satu saham pada Rp1.000 ke keseluruhan kepemilikan, kembali ke tawaran Rp900, lalu memperlihatkan penilaian ulang totalnya. Setelah itu hanya bagian yang benar-benar ditransaksikan bergerak ke pembeli dan uang bergerak ke penjual. Perbedaan skala menjadi pengungkapan utama.

100 petak mewakili 100 juta saham, tiap petak 1 juta. Saat transaksi ilustratif, satu petak berpindah. Label skala tetap terlihat. Jangan membuat 100 juta partikel atau karakter berpindah tanpa hubungan yang terbaca.

Identitas Dukun Bursa hadir lewat maskot asli sebagai pengarah perhatian pada pertanyaan dan Wangsit, serif editorial, warna ink/paper/olive, tekstur berlapis dan bayangan kontak. Bukan atribut mistis acak, uang terbakar, bola bercahaya atau dashboard trading rekaan.

Usulan permukaan menunggu jawaban chat: charcoal untuk hook, paper hangat untuk penjelasan, charcoal untuk Wangsit. Format 1080×1920 dari outline. Font dan aset identitas mengikuti brand proyek.

## Referensi dan batas adopsi

Memori episode 4: kamera disukai secara eksplisit, elemen dan animasinya belum disukai. Itu tidak menyetujui komposisi atau implementasi episode 5.

[video-001 detail](../../../research/video-breakdowns/ref-001/shots_detail.jpg) telah diperiksa. Observed: objek foreground terpotong membingkai fokus utama dan skala teks sangat berbeda. Inferred: fokus/overlap dapat menjadi penghubung perhatian; gambar sampel tidak membuktikan kurva kamera. Proposed: dukungan foreground yang terkait saham/transaksi dan hold pada hitungan. Glow, salib dekoratif dan tulisan latar dari referensi tidak diadopsi.

Mekanisme pembanding motion-graphics: `tsenta-one-click-wall`, karena perubahan pada satu titik diikuti pengungkapan skala. Konsep baru lebih tepat daripada UI produk karena materi membahas valuasi hipotetis. Perbandingan ini baru pilihan konseptual dari panduan; MP4/contact sheet approved belum diperiksa. Gate riset/referensi belum dijalankan. Keduanya wajib sebelum kode komposisi jika arah ini diteruskan.

## Lanjutan

Kunci konteks angka emas dan kumpulkan bukti lokal yang masih kosong. Setelah review arah visual/aset, susun storyboard rinci dan preflight referensi. Jangan menyamakan persetujuan rencana dengan izin ekspor.
