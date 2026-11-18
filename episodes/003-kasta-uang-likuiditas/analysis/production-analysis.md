# Analisis produksi 003

Tanggal: 18 November 2026. Analisis awal berikut dipertahankan sebagai konteks. Status terbaru: implementasi seluruh episode diizinkan setelah audit dan penerimaan ilustrasi uang pengguna, lalu diselesaikan untuk review Studio. Render/export tidak diizinkan. Lihat ../production.md.

## Intake dan durasi

Tiga berkas asli sudah terikat lewat [inputs.json](../inputs.json). Hash dan metadata ada di [inventory.json](inventory.json). Audio PCM mono 44.100 Hz, 16 bit, 140,88 detik. Komposisi 30 fps membutuhkan 4.227 frame. Audio tetap utuh pada 1x. Pengguna menegaskan durasi audio selalu diprioritaskan atas batas dokumen. Target 120 detik dan timestamp outline tidak menjadi dasar pemotongan. Alignment belum dilakukan; seluruh pembagian berikut berbasis urutan narasi, tanpa timestamp presisi.

## Penonton dan cerita

Investor ritel pemula diajak memahami mengapa saham bagus belum tentu naik ketika pendanaan dan permintaan melemah. Alur: pertanyaan pembuka, analogi aliran air, agregat moneter, kredit menciptakan simpanan, batas bank, transmisi bunga, lalu koreksi hubungan M2 dengan IHSG dan inflasi. Penutup mengajak melihat asal, laju dan tujuan aliran uang.

Tantangan terbesar adalah membedakan stok uang, penciptaan uang, perpindahan uang dan likuiditas transaksi saham. Analogi air membantu kontinuitas tetapi tidak boleh menjadi model hidraulik seolah bank hanya meneruskan deposito lama.

## Batas fakta dan kebutuhan penjelasan

| Bagian | Penjelasan visual yang diperlukan | Kekeliruan yang dicegah |
|---|---|---|
| Hook | Chart ilustratif melemah, lalu perhatian berpindah ke saluran pendanaan | Grafik terlihat sebagai rekaman IHSG nyata atau likuiditas sebagai satu-satunya penyebab harga |
| M0 dan M1 | Cadangan bank di BI dipisahkan dari uang publik; tunai menghubungkan kategori | Empat lingkaran bersarang M0 seluruhnya di dalam M1 |
| M2 Indonesia | M1 ditambah komponen uang kuasi dan surat berharga yang memenuhi definisi | RDPU otomatis masuk M2; komponen dijumlah dua kali |
| M3 | Panel yurisdiksi kawasan euro terpisah, instrumen tambahan kontekstual | M3 sebagai uang paus atau agregat Indonesia yang identik |
| Kredit Rp100 juta | Aset kredit dan kewajiban simpanan bank bertambah bersamaan; peminjam juga berutang | Saldo baru sebagai kekayaan bersih gratis, atau cadangan BI diberikan langsung ke publik |
| Batas bank | Modal, likuiditas dan risiko mengendalikan pemberian kredit; penarikan menekan aset likuid | Bank menciptakan uang tanpa batas; setiap penarikan berarti kebangkrutan |
| Bursa | Bunga memengaruhi biaya kredit; cabang ke bisnis dan permintaan investasi bersifat kemungkinan | Panah kausal pasti atau M2 sebagai kedalaman order book |
| Inflasi dan penutup | Dana bisa ditahan, dipakai membeli barang, atau berpindah pemilik; produksi ikut ditampilkan | Pembelian saham sekunder otomatis menciptakan uang, atau M2 memastikan inflasi |

Narasi sudah menyebut ketidakpastian dan perbedaan yurisdiksi. PDF BI yang diberikan pengguna telah diperiksa. Tabel 1 halaman 1 sesuai dengan outline: M2 Rp10.587,9 triliun, 8,3% yoy, M1 Rp6.029,3 triliun dan uang kartal di luar bank Rp1.233,7 triliun. Angka September bersifat sementara. Angka tersebut boleh menjadi bukti pendukung bila diperlukan, bukan tambahan wajib ke narasi. Rp100 juta adalah contoh konseptual dari narasi, bukan data empiris.

## Konteks produksi terakhir

Perintah history mengembalikan dua catatan, 002 dan 001. Tidak ada catatan ketiga. Relevansi: hindari headline kiri berulang dan ilustrasi yang hanya menjadi ornamen; gunakan hubungan objek yang menjelaskan mekanisme. Kamera, fokus dan respons layer dapat mengarahkan perhatian, tetapi koordinat episode lama bukan aturan baru. Status suka opening 002 hanya reported_like; perbaikan diagram dan layout berstatus reported_fixed. Persetujuan final keduanya tidak tercatat.

## Arah visual untuk dibahas

Gunakan jalur aliran air sebagai penghubung, dengan perubahan skala dari agregat ekonomi ke rekening dan neraca. Setiap bab memerlukan objek utama berbeda, bukan wadah identik yang ditumpuk. Diagram neraca menjadi kandidat adegan representatif jika implementasi nanti disetujui karena harus membuktikan keserentakan, keterbacaan angka, dan perpindahan perhatian.

Palette/font awal mengikuti [brand](../../../docs/brand.md). Logo dan maskot memakai salinan asli. Kontras gelap/terang menandai pergantian gagasan; tidak menetapkan pergantian di setiap kalimat. Supporting detail dapat berupa sambungan pipa, indikator aliran, garis rekening dan bayangan kedalaman, dengan bobot di bawah mekanisme utama. Caption per kata tetap default, penempatan diputuskan setelah komposisi dan alignment.

Referensi adopted untuk arah eksplorasi: [video-005 breakdown](../../../research/video-breakdowns/ref-005/breakdown.md), variasi hero dan pergantian terang/gelap mengikuti beat naratif. Ini pembacaan analisis lokal, bukan verifikasi baru keyframe atau sinkron musik. Palet merah, template master dan tempo referensi tidak diadopsi. Tidak perlu studi video baru pada tahap aset.

## Status dan diskusi

Sumber BoE dan BIS diperoleh dan isi teks relevan diperiksa. Ekstraksi teks bukan verifikasi layout screenshot. Preview halaman pertama dibuat sebagai derivative, belum dipilih sebagai crop final. ECB kemudian berhasil lewat agent-browser; HTML body dan teks tersimpan, definisi M3 terkonfirmasi. Pengambilan BI via browser tetap gagal, tetapi PDF kemudian diberikan pengguna dan diperiksa sehingga status BI menjadi acquired. PDF kreatif KONTEN 67 tidak termasuk tiga input yang tersedia.

Durasi 140,88 detik pada 1x telah ditegaskan pengguna. Arah visual disetujui dengan ucapan "Untuk arah visual, gue aman sih." Persetujuan terbatas pada arah visual. Sumber BI sudah tersedia; PDF kreatif opsional jika hendak digunakan. Storyboard dan scene pertama kemudian diminta pengguna. Lihat storyboard.md dan production.md untuk kondisi terkini. Audio penuh dengan sisa hitam; belum ada export.
