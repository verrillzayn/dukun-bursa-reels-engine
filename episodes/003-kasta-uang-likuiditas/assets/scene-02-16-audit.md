# Audit aset scene 02–16

Status terbaru: TERPENUHI. Pengguna menyediakan delapan ilustrasi rupiah dan koin Rp1.000 serta memilih ilustrasi ini menggantikan foto asli. Pengguna menyatakan "Lo boleh langsung implementasi." Kebutuhan manual_required di bawah merupakan hasil audit sebelum keputusan tersebut, bukan blocker aktif. Implementasi penuh kini ada di ../production.md.


18 November 2026. Audit sebelum implementasi. Kode Opening.tsx dan Root.tsx dibaca tanpa perubahan. Scene 01 terbaru dipertahankan, termasuk gerak Likuiditas yang sudah dikurangi. Implementasi scene 02–16 diizinkan pengguna setelah kebutuhan aset terpenuhi. Render/export tidak diizinkan.

## Hasil

Menunggu foto uang kertas rupiah dan koin rupiah asli atau keputusan pengguna. Klasifikasi C02 planned_native pada asset-plan.md perlu diperinci: rekening dan instrumen konseptual tetap native, tetapi uang fisik memakai foto asli. Jangan mengganti kebutuhan ini dengan persegi panjang banknote atau lingkaran koin generik. Ini kebutuhan representasi objek, bukan permintaan data baru.

Enam frame ref-001 sampai ref-006 sudah dilihat langsung. Ref-002/005/006 memperlihatkan detail uang fotografis sebagai pusat perhatian; ref-004 memperlihatkan foreground besar yang memotong bidang dan membingkai hero. Ref-001/003 memberi contoh ruang baca, huruf samar, garis melengkung dan dekor tepi. Yang diadaptasi adalah relasi ukuran, crop, fokus dan lapisan. Frame statis tidak membuktikan timing gerak. Jangan mengambil uang dolar dari screenshot referensi atau menampilkannya sebagai rupiah.

## Pemetaan seluruh scene

| Scene | Hero dan supporting | Background, foreground dan dekor | Status dan keputusan |
|---|---|---|---|
| 02 | Tetesan, permukaan dan jalur air sebagai analogi | Paper bertekstur, ripple, garis lengkung, bidang air depan | Native. Tidak perlu foto air. |
| 03 | M0 bercabang ke tunai publik dan rekening cadangan bank di BI | Domain BI native di belakang; uang fisik di depan cabang publik; garis pemilik dan bayangan | Foto rupiah kertas dan koin manual_required. Rekening cadangan native, tidak digambar sebagai tumpukan uang publik. |
| 04 | Tunai asli berpindah dekat dompet native, giro dan tabungan likuid native | Cadangan BI redup di luar domain publik, jalur bayar, crop uang sebagai lapisan depan | Memakai ulang foto scene 03. Tidak perlu foto tangan atau UI aplikasi bank. |
| 05 | Cakupan M1, deposito, valas dan surat berharga konseptual | Batas M2 Indonesia, cap jatuh tempo konseptual, simbol mata uang, lapisan kertas | Native kecuali foto tunai M1 yang dipakai ulang. Valas berupa saldo berdenominasi valuta, bukan banknote dolar palsu. Dokumen konseptual tanpa institusi atau klaim transaksi nyata. |
| 06 | PDF BI asli, Tabel 1 halaman 1 | Ink, bayangan kertas, highlight terpisah, tepi dokumen di depan | Source acquired. Raster/crop diturunkan dari PDF lokal saat implementasi, bukan screenshot rekaan. Periode dan status sementara harus terlihat jika angka terbaca. |
| 07 | Diagram M3 kawasan euro, tambahan repo/MMF/utang MFI | Paper, penanda yurisdiksi, batas cakupan, arsip ECB sebagai dukungan jika terbaca | Native dengan definisi dari HTML ECB acquired. Bukti visual bila dipakai harus dari halaman asli, bukan tabel yang mengaku screenshot. Tidak perlu foto euro. |
| 08 | Cabang tunai ke M1, cadangan bank berhenti di BI | Pemisah yurisdiksi, garis rekening, domain kepemilikan, tunai depan | Memakai ulang foto rupiah. Diagram native. Tidak menyarangkan seluruh M0 dalam M1. |
| 09 | Pertanyaan asal uang, kursor dan dua kolom neraca | Ink lapang, angka samar, garis rekening dan crop tipografi | Native. Tidak perlu mesin cetak atau foto bank. |
| 10 | Kredit dan kewajiban simpanan +Rp100 juta muncul bersamaan | Rel neraca, rekening dan utang peminjam, bayangan, atribusi BoE | Native konseptual. BoE PDF/HTML acquired. Tidak memakai foto tumpukan kas sebagai penciptaan deposit. |
| 11 | Neraca dengan bantalan modal, aset pembayaran, pemeriksaan risiko | Pengendali di kedalaman berbeda, rel pembayaran di depan | Native. Tidak perlu foto gembok atau perisai. Tidak menambah rasio regulator. |
| 12 | Bank dan antrean generik, kas keluar, kredit tetap sebagai tagihan | Reservoir aset likuid di belakang, figur depan, jalur keluar | Foto rupiah dipakai ulang untuk kas fisik. Bank/figur/reservoir native. Tidak perlu foto bank run historis. |
| 13 | Jalur bunga ke kredit lalu bisnis dan investasi | Paper, alat produksi native, cabang bersyarat, bidang produksi depan | Native. Tidak perlu foto pabrik. Hubungan alat, barang dan aliran menjelaskan ekspansi, bukan dekor stok. |
| 14 | M2 dan IHSG dipisah tanda tidak sama; dana ke simpan/belanja/pemilik baru | Jalur bercabang, rekening pembeli/penjual, token konseptual depan | Native. Token bukan banknote palsu. Tidak perlu chart IHSG historis. Pembayaran saham berpindah ke penjual. |
| 15 | Loop uang dan jalur barang terpisah | Barang produksi native di kedalaman lain, stok dan arus, atribusi BIS | Native. BIS PDF acquired. Tidak perlu foto barang atau grafik empiris baru. |
| 16 | Maskot open asli, sungai bercabang, sumber/arus/tujuan | Bidang paper/ink berlapis, crop garis, huruf samar, foreground sungai | Brand acquired dan native. Hold identitas sampai audio habis. |

## Permintaan aset gabungan

1. Satu uang kertas rupiah asli, idealnya Rp100.000 atau Rp50.000. Untuk scene 03/04/05/08/12 sebagai tunai publik dan kas pembayaran. Satu sisi cukup, seluruh tepi utuh, tampak depan dengan perspektif ringan maksimal sekitar 20 derajat. PNG transparan ideal, sisi panjang minimal 1800 px. JPG foto sendiri di latar putih polos juga diterima untuk dibuat cutout lokal. Tidak perlu bundel tambahan; beberapa salinan foto yang sama cukup untuk komposisi konseptual, tanpa mengklaim jumlah kas nyata.
2. Satu koin rupiah asli, idealnya Rp1.000. Untuk scene 03/04 dan foreground scene 12 sebagai komponen tunai serta kontras material terhadap uang kertas. Tampak muka atau tiga perempat ringan, seluruh tepi utuh, minimal 800 px. PNG transparan ideal, JPG berlatar putih polos diterima.

Cara paling langsung: foto uang milik sendiri dengan cahaya jendela menyebar, tanpa flash/silau dan tanpa jari menutupi uang. Alternatif katalog resmi untuk memilih desain: https://www.bi.go.id/id/rupiah/gambar-uang/Default.aspx . URL ini panduan sumber, belum diakses atau diverifikasi pada audit ini. Jika memakai gambar dari sana, sertakan URL halaman/file asal. Jangan mengambil thumbnail kecil atau cutout dari frame referensi. Tidak perlu mengunggah dokumen BI/ECB/BoE/BIS lagi.

## Pemeriksaan dan kelanjutan

Inventaris episode dan public hanya memuat bukti, brand, input dan turunan halaman dokumen; tidak ada foto uang kertas/koin siap pakai. Provenance dan batas fakta dalam analysis/production-analysis.md sudah dibaca. Git status gagal karena dubious ownership; tidak mengubah konfigurasi global. Tidak ada kode, audio atau input diubah. Tidak ada render/export, pemeriksaan frame implementasi baru atau klaim verifikasi dengar caption. Kandidat ASR tetap belum seluruhnya diverifikasi.

Setelah aset/keputusan pengguna diterima: periksa gambar dan provenance, lanjut scene 02–16 dengan audio utuh 140,88 detik pada 1x, verifikasi span caption meragukan dan angka terhadap audio, periksa adegan/transisi terpilih dan siapkan review Studio. Izin implementasi bersyarat tetap berlaku; tidak meminta izin yang sama lagi.
