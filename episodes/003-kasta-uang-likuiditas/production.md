# Production

Current stage: revision-03-preview-review.

Studio: http://localhost:3000/KastaUangReview . Revisi audio serta exit penutup siap review pengguna. Belum ada persetujuan final dan tidak ada render/export.

## Arah revisi dari pengguna

Pengguna meminta mempelajari ref-001 detik 0–5 untuk transisi/animasi, ref-002 untuk timing natural dan ref-003 untuk pergantian latar. Kritik lain: pergantian light/dark mengganggu, putih terlalu umum, kamera kurang bergerak, teks dekoratif mengganggu penjelasan, serta posisi dan fungsi elemen belum menjelaskan dengan baik.

[Studi referensi](analysis/revision-02-reference/findings.md) memisahkan observasi sampel dari keputusan adaptasi. Media sumber tetap utuh. Tidak dibuat video perbandingan atau export.

## Implementasi terkini

- Audio asli tetap utuh 140,88 detik pada 1×, komposisi 4.227 frame pada 30 fps. Hash ketiga input sama dengan inventaris awal. Caption dan timing kata tidak diubah pada revisi ini.
- Isi scene 01 dan gerak Likuiditas yang telah ditenangkan tetap. Hanya fade hitam di ekor pembuka dihapus dan masa tampil diperpanjang 0,55 detik untuk menyambung permukaan berikutnya.
- Scene 02–08 memakai satu bidang sage bertekstur serat/grid halus. Scene 09–12 ink. Scene 13–15 sage. Penutup ink. Pergantian warna mengikuti bab dan memakai reveal lingkaran/bidang naik, bukan cut bergantian di setiap scene.
- Scene keluar tetap hidup sekitar 0,55 detik saat scene baru masuk. Kamera keluar bergerak/melebar dan kehilangan fokus; kamera masuk resolve kemudian hold. Jalur perhatian kamera diatur terpisah per scene. Caption, atribusi dan logo berada di luar kamera diagram.
- Permukaan air mengantar ke M0, koin tunai melintas dekat lensa ke M1, garis rekening menuju neraca, dan token pembayaran menuju loop. Reveal bab menghadirkan latar lebih dulu sebelum teks agar tidak terbaca sebagai fragmen huruf.
- Huruf dekoratif besar dihapus dari semua scene lanjutan, termasuk diagram. Garis melengkung dan tekstur berkontras rendah tetap membingkai frame.
- Diagram M0 membedakan cabang pemilik; M1 menghubungkan uang publik ke pembayaran kebutuhan; M2 mengelompokkan deposito/valas di uang kuasi dan menambah surat berharga satu kali; M3 kawasan euro tetap terpisah. Koreksi M0/M1 memakai irisan tunai, cadangan BI di luar M1, luas bukan data.
- Neraca kredit memperlihatkan aset dan kewajiban bank bersamaan, kemudian hubungan ke utang/saldo peminjam. Pengendali kredit terhubung pada permohonan, bank dan hasil kredit. Penarikan menunjukkan kas bank berkurang sementara tagihan tetap ada. Jalur bunga berakhir di kredit lalu cabang bisnis/investasi. Jalur barang dipisahkan secara ruang dari loop uang.
- BI tetap crop Tabel 1 PDF asli dengan September 2026 dan status sementara. Definisi/atribusi ECB, BoE, BIS tetap. Ilustrasi rupiah pengguna dan artwork/watermark tetap. Tidak ada screenshot/data faktual rekaan.

Kode episode ada di [Scenes.tsx](implementation/Scenes.tsx) dan [Opening.tsx](implementation/Opening.tsx). Nilai posisi, warna, durasi dan jalur kamera ditulis di sana. Caption/partikel tetap dihitung dari data, bukan node edit terpisah untuk setiap kata/token.

## Pemeriksaan

TypeScript, lint file episode dan diagnostik editor lulus. Assertion memeriksa 15 scene lanjutan tanpa celah sampai frame 4.226, overlap, hash input, audio tanpa trim/speed/volume override dan penghapusan ghost lettering. [Hasil terstruktur](analysis/revision-02-checks.json) menyimpan rinciannya.

[Contact sheet diagram](analysis/revision-02-preview/diagrams-contact.jpg) dan [transisi awal](analysis/revision-02-preview/transitions-contact.jpg) diperiksa. Satu siklus koreksi menghubungkan asal jalur kredit, menunda jalur rekening sampai labelnya hadir, menghindari catatan sumber ganda saat overlap dan menunda teks pada reveal lingkaran. [Contact sheet sesudah koreksi](analysis/revision-02-fix/fix-contact.jpg) diperiksa, hasilnya dapat dibaca dan tidak ditemukan overlap material pada sampel tersebut.

Playback terarah dimulai pada 26,5 detik dan teramati sampai 50,2 detik, lalu dari 64,2 sampai 101,73 detik. Audio duration 140.88, rate 1, berjalan, tanpa alert/runtime error terdeteksi. Capture tambahan juga tanpa console error. Tidak dilakukan pemeriksaan seluruh frame atau full suite berulang. Capture viewport adalah gambar Studio, bukan export video.

## Berikutnya

Pengguna review gerak/transisi, ritme dan kejelasan diagram pada episode lengkap. Timing caption memakai pemeriksaan ASR/struktur sebelumnya; verifikasi dengar seluruh kata masih belum selesai. Render/export menunggu instruksi eksplisit. Persetujuan dan feedback historis ada di [production.json](production.json) serta [memory](../../production-memory/episodes/003-kasta-uang-likuiditas/record.json).

## Audio revisi

Musik Sound4Stock marimba diturunkan ke gain 0,05. `whoosh-medium-soft` tetap pada seluruh 15 transisi. Cue tambahan memakai sentuhan marker, koin, latch mekanis, kertas, tick angka, uang kertas dan tap pembayaran untuk momen diagram utama. Timing mengikuti sync point kit; cue tercatat di [audio-map.md](analysis/audio-map.md). Narasi asli tetap 1× dan tidak dipotong. Preview siap ditinjau; tidak ada render/export.

## Exit penutup

Pengguna menanyakan cabang pita hijau yang mengarah ke maskot di frame akhir. Cabang tanpa label itu dihapus; jalur utama tetap menghubungkan gagasan tercipta, mengalir dan bermuara. Setelah kata terakhir selesai pada 138,52 detik, isi adegan memudar dan logo Dukun Bursa bergerak dari kiri atas ke tengah sambil membesar. Capture frame penutup ada di [closing-exit](analysis/closing-exit). Belum ada persetujuan final atau render/export.
